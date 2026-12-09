"use client"

import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Loader2, BookOpen, Headphones } from 'lucide-react'
import { trackCRMEvent } from '@/src/components/CRMTracker'
import styles from './HomeEN.module.css'

const WAVE_BARS = [
  34, 52, 68, 44, 82, 94, 58, 40, 74, 88, 64, 48, 92, 76,
  54, 62, 86, 98, 70, 46, 78, 84, 56, 42, 68, 74, 50, 36,
]

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const whole = Math.floor(sec)
  const mins = Math.floor(whole / 60)
  const secs = whole % 60
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export default function AudiobookSamplePlayer({ onOpenChapter }) {
  const audioRef = useRef(null)
  const trackedRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [hasLoadedSrc, setHasLoadedSrc] = useState(false)
  const [error, setError] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(50)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onTime = () => setCurrentTime(audio.currentTime || 0)
    const onMeta = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration)
      }
    }
    const onCanPlay = () => setLoading(false)
    const onWaiting = () => setLoading(true)
    const onPlaying = () => {
      setLoading(false)
      setPlaying(true)
    }
    const onPause = () => setPlaying(false)
    const onEnded = () => {
      setPlaying(false)
      setCurrentTime(0)
    }
    const onError = () => {
      setLoading(false)
      setPlaying(false)
      setError(true)
    }

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onMeta)
    audio.addEventListener('canplay', onCanPlay)
    audio.addEventListener('waiting', onWaiting)
    audio.addEventListener('playing', onPlaying)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', onError)

    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onMeta)
      audio.removeEventListener('canplay', onCanPlay)
      audio.removeEventListener('waiting', onWaiting)
      audio.removeEventListener('playing', onPlaying)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', onError)
    }
  }, [])

  async function togglePlay() {
    const audio = audioRef.current
    if (!audio) return

    setError(false)

    if (!hasLoadedSrc) {
      audio.src = '/api/audiobook-sample?lang=en'
      setHasLoadedSrc(true)
    }

    if (audio.paused) {
      setLoading(true)
      if (!trackedRef.current) {
        trackedRef.current = true
        try {
          trackCRMEvent('audiobook_sample_play', {
            language: 'en',
            metadata: { chapter: 1, sampleSeconds: 50 },
          })
        } catch {
          // Ignore analytics failures locally
        }
      }
      try {
        await audio.play()
      } catch {
        setLoading(false)
        setPlaying(false)
        setError(true)
      }
    } else {
      audio.pause()
    }
  }

  function handleSeek(e) {
    const audio = audioRef.current
    if (!audio || !hasLoadedSrc || !Number.isFinite(duration) || duration <= 0) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    audio.currentTime = pct * duration
    setCurrentTime(audio.currentTime)
  }

  const progress = duration > 0 ? Math.min(1, currentTime / duration) : 0

  return (
    <div className={styles.audioDock} role="region" aria-label="Audiobook Chapter 1 sample player">
      <audio ref={audioRef} preload="none" />

      <div className={styles.audioDockTop}>
        <button
          type="button"
          className={styles.audioPlayBtn}
          onClick={togglePlay}
          aria-label={playing ? 'Pause audiobook preview' : 'Play 50-second audiobook preview'}
        >
          {loading ? (
            <Loader2 size={16} strokeWidth={2.2} className={styles.audioSpinner} />
          ) : playing ? (
            <Pause size={16} strokeWidth={2.2} />
          ) : (
            <Play size={16} strokeWidth={2.2} style={{ marginLeft: 2 }} />
          )}
        </button>

        <div className={styles.audioMetaCol}>
          <div className={styles.audioTag}>
            <Headphones size={11} strokeWidth={2} />
            <span>Audiobook Sample · Ch. 1</span>
          </div>
          <div className={styles.audioSub}>
            {error
              ? 'Preview loading from cloud. Read Chapter 1 meanwhile.'
              : playing
                ? 'Listening to official narration'
                : 'Hear the narration before you buy'}
          </div>
        </div>

        <button
          type="button"
          className={styles.lookInsideBtn}
          onClick={onOpenChapter}
        >
          <BookOpen size={13} strokeWidth={1.75} />
          <span>Read Ch. 1</span>
        </button>
      </div>

      <div className={styles.audioWaveRow}>
        <button
          type="button"
          className={styles.audioWaveTrack}
          onClick={handleSeek}
          aria-label="Seek audiobook preview"
        >
          {WAVE_BARS.map((height, idx) => {
            const barPct = (idx + 0.5) / WAVE_BARS.length
            const active = barPct <= progress
            return (
              <span
                key={idx}
                className={`${styles.audioWaveBar} ${active ? styles.audioWaveBarActive : ''} ${playing ? styles.audioWaveBarPlaying : ''}`}
                style={{
                  height: `${height}%`,
                  animationDelay: `${(idx % 7) * 90}ms`,
                }}
              />
            )
          })}
        </button>
        <span className={styles.audioTime}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>
      </div>
    </div>
  )
}
