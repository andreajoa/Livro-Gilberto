import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

const SAMPLE_SECONDS = 50
const FADE_SECONDS = 2.5
const CACHE_TTL_MS = 1000 * 60 * 60 * 6 // 6 hours in-memory cache
const DEFAULT_R2_BASE = 'https://pub-759249f9c01040749acb04ae6efb3a00.r2.dev'
const R2_USER_AGENT = 'Mozilla/5.0 (compatible; GilbertoSouzaBookPreview/1.0)'

const sampleCache = new Map()

function normalizeLang(value) {
  const lang = String(value || 'en').toLowerCase()
  if (lang.startsWith('pt')) return 'pt'
  if (lang.startsWith('es')) return 'es'
  return 'en'
}

function encodeObjectKey(key) {
  return key
    .split('/')
    .map((part) => encodeURIComponent(part).replace(/\(/g, '%28').replace(/\)/g, '%29'))
    .join('/')
}

function parseWavHeader(buf) {
  if (buf.length < 44) return null
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') {
    return null
  }

  let offset = 12
  let fmt = null
  let dataOffset = -1
  let dataSize = 0

  while (offset + 8 <= buf.length) {
    const id = buf.toString('ascii', offset, offset + 4)
    const size = buf.readUInt32LE(offset + 4)
    const bodyStart = offset + 8

    if (id === 'fmt ' && bodyStart + 16 <= buf.length) {
      const audioFormat = buf.readUInt16LE(bodyStart)
      const numChannels = buf.readUInt16LE(bodyStart + 2)
      const sampleRate = buf.readUInt32LE(bodyStart + 4)
      const rawByteRate = buf.readUInt32LE(bodyStart + 8)
      const blockAlign = buf.readUInt16LE(bodyStart + 12) || Math.max(1, numChannels * 2)
      const bitsPerSample = buf.readUInt16LE(bodyStart + 14)
      // Recompute true PCM byteRate to guard against generators that miswrite byteRate
      const byteRate = audioFormat === 1 && sampleRate > 0 && blockAlign > 0
        ? sampleRate * blockAlign
        : rawByteRate

      fmt = {
        audioFormat,
        numChannels,
        sampleRate,
        byteRate,
        blockAlign,
        bitsPerSample,
      }
    } else if (id === 'data') {
      dataOffset = bodyStart
      dataSize = size
      break
    }

    offset = bodyStart + size + (size % 2)
  }

  if (!fmt || dataOffset < 0 || !fmt.byteRate || !fmt.blockAlign) return null
  return { ...fmt, dataOffset, dataSize }
}

function buildCanonicalWav(fmt, pcmBuffer) {
  const header = Buffer.alloc(44)
  header.write('RIFF', 0, 4, 'ascii')
  header.writeUInt32LE(36 + pcmBuffer.length, 4)
  header.write('WAVE', 8, 4, 'ascii')
  header.write('fmt ', 12, 4, 'ascii')
  header.writeUInt32LE(16, 16)
  header.writeUInt16LE(fmt.audioFormat, 20)
  header.writeUInt16LE(fmt.numChannels, 22)
  header.writeUInt32LE(fmt.sampleRate, 24)
  header.writeUInt32LE(fmt.byteRate, 28)
  header.writeUInt16LE(fmt.blockAlign, 30)
  header.writeUInt16LE(fmt.bitsPerSample, 32)
  header.write('data', 36, 4, 'ascii')
  header.writeUInt32LE(pcmBuffer.length, 40)
  return Buffer.concat([header, pcmBuffer])
}

function applyFadeOut16Bit(pcm, fmt, fadeSec) {
  if (fmt.audioFormat !== 1 || fmt.bitsPerSample !== 16) return
  const totalFrames = Math.floor(pcm.length / fmt.blockAlign)
  const fadeFrames = Math.min(totalFrames, Math.floor(fmt.sampleRate * fadeSec))
  if (fadeFrames <= 0) return

  const startFrame = totalFrames - fadeFrames
  for (let f = 0; f < fadeFrames; f++) {
    const progress = f / fadeFrames
    const gain = Math.cos(progress * Math.PI * 0.5)
    const frameByte = (startFrame + f) * fmt.blockAlign
    for (let ch = 0; ch < fmt.numChannels; ch++) {
      const samplePos = frameByte + ch * 2
      if (samplePos + 2 <= pcm.length) {
        const val = pcm.readInt16LE(samplePos)
        pcm.writeInt16LE(Math.round(val * gain), samplePos)
      }
    }
  }
}

async function loadTrimmedSample(lang) {
  const cached = sampleCache.get(lang)
  if (cached && Date.now() - cached.createdAt < CACHE_TTL_MS) {
    return cached
  }

  const upper = lang.toUpperCase()
  const baseUrl = (
    process.env.R2_BASE_URL ||
    process.env.NEXT_PUBLIC_R2_BASE_URL ||
    DEFAULT_R2_BASE
  ).replace(/\/+$/, '')

  const folder = String(process.env[`AUDIO_${upper}_FOLDER`] || upper).replace(/^\/+|\/+$/g, '')
  const candidates = ['00 download.wav', 'download (1).wav']

  let sourceUrl = ''
  let probeRes = null

  for (const name of candidates) {
    const candidateUrl = `${baseUrl}/${encodeObjectKey(`${folder}/${name}`)}`
    const res = await fetch(candidateUrl, {
      headers: {
        Range: 'bytes=0-4095',
        'User-Agent': R2_USER_AGENT,
      },
      cache: 'no-store',
    })
    if (res.ok || res.status === 206) {
      sourceUrl = candidateUrl
      probeRes = res
      break
    }
  }

  if (!probeRes || !sourceUrl) {
    return null
  }

  const probeBuf = Buffer.from(await probeRes.arrayBuffer())
  const wav = parseWavHeader(probeBuf)

  let finalBuffer
  let contentType = 'audio/wav'

  if (wav) {
    const targetBytes = Math.min(
      wav.dataSize || wav.byteRate * SAMPLE_SECONDS,
      wav.byteRate * SAMPLE_SECONDS
    )
    const alignedBytes = targetBytes - (targetBytes % wav.blockAlign)
    const rangeStart = wav.dataOffset
    const rangeEnd = wav.dataOffset + alignedBytes - 1

    const dataRes = await fetch(sourceUrl, {
      headers: {
        Range: `bytes=${rangeStart}-${rangeEnd}`,
        'User-Agent': R2_USER_AGENT,
      },
      cache: 'no-store',
    })

    if (!dataRes.ok && dataRes.status !== 206) return null

    let raw = Buffer.from(await dataRes.arrayBuffer())
    if (dataRes.status === 200 && raw.length > wav.dataOffset) {
      raw = raw.subarray(wav.dataOffset, wav.dataOffset + alignedBytes)
    } else if (raw.length > alignedBytes) {
      raw = raw.subarray(0, alignedBytes)
    }

    const pcmCopy = Buffer.from(raw)
    const cleanLen = pcmCopy.length - (pcmCopy.length % wav.blockAlign)
    const pcmAligned = pcmCopy.subarray(0, cleanLen)

    applyFadeOut16Bit(pcmAligned, wav, FADE_SECONDS)
    finalBuffer = buildCanonicalWav(wav, pcmAligned)
    contentType = 'audio/wav'
  } else {
    const fallbackRes = await fetch(sourceUrl, {
      headers: {
        Range: 'bytes=0-850000',
        'User-Agent': R2_USER_AGENT,
      },
      cache: 'no-store',
    })
    if (!fallbackRes.ok && fallbackRes.status !== 206) return null
    const raw = Buffer.from(await fallbackRes.arrayBuffer())
    finalBuffer = raw.subarray(0, Math.min(raw.length, 850000))
    contentType = fallbackRes.headers.get('content-type') || 'audio/mpeg'
  }

  const entry = {
    buffer: finalBuffer,
    contentType,
    createdAt: Date.now(),
  }
  sampleCache.set(lang, entry)
  return entry
}

function serveBufferWithRange(request, entry) {
  const { buffer, contentType } = entry
  const total = buffer.length
  const rangeHeader = request.headers.get('range')

  const baseHeaders = {
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    'X-Content-Type-Options': 'nosniff',
  }

  if (rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader)
    if (match) {
      const start = match[1] ? parseInt(match[1], 10) : 0
      const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1

      if (start >= total || start > end) {
        return new NextResponse(null, {
          status: 416,
          headers: { ...baseHeaders, 'Content-Range': `bytes */${total}` },
        })
      }

      const slice = buffer.subarray(start, end + 1)
      return new NextResponse(slice, {
        status: 206,
        headers: {
          ...baseHeaders,
          'Content-Range': `bytes ${start}-${end}/${total}`,
          'Content-Length': String(slice.length),
        },
      })
    }
  }

  return new NextResponse(buffer, {
    status: 200,
    headers: {
      ...baseHeaders,
      'Content-Length': String(total),
    },
  })
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const lang = normalizeLang(searchParams.get('lang'))
    const entry = await loadTrimmedSample(lang)

    if (!entry) {
      return NextResponse.json(
        { error: 'Audiobook preview not available' },
        { status: 404 }
      )
    }

    return serveBufferWithRange(request, entry)
  } catch (err) {
    console.error('Audiobook sample error:', err)
    return NextResponse.json({ error: 'Unable to stream preview' }, { status: 500 })
  }
}
