"use client"

import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, BookOpen, ExternalLink } from 'lucide-react'
import AmbientEmbers3D from './AmbientEmbers3D'
import { ChapterPreviewModal, EnBuyButton } from './EnInteractiveUI'
import { BOOK_EN } from '@/src/lib/enBookData'
import styles from './HomeEN.module.css'

const VIDEO_RATE = 0.65
const FADE_SEC = 1.2

export default function HeroBookStage3D() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const phaseRef = useRef('idle')
  const [videoOpacity, setVideoOpacity] = useState(0)
  const [previewOpen, setPreviewOpen] = useState(false)
  const prefersReduced = useReducedMotion()

  // Scroll-driven depth separation across planes
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, -110])
  const bookScrollY = useTransform(scrollYProgress, [0, 1], [0, -56])
  const bookScrollRotateY = useTransform(scrollYProgress, [0, 1], [-12, 16])
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.09])

  // Pointer-driven 3D book physics (outside React state render cycle)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 150, damping: 20, mass: 0.5 })
  const springY = useSpring(rawY, { stiffness: 150, damping: 20, mass: 0.5 })

  const tiltRotateY = useTransform(springX, [-0.5, 0.5], [-16, 16])
  const tiltRotateX = useTransform(springY, [-0.5, 0.5], [11, -11])
  const shadowX = useTransform(springX, [-0.5, 0.5], [18, -18])
  const glintBg = useTransform([springX, springY], ([x, y]) => {
    const gx = Math.round((x + 0.5) * 100)
    const gy = Math.round((y + 0.5) * 100)
    return `radial-gradient(circle at ${gx}% ${gy}%, rgba(255, 224, 168, 0.42) 0%, rgba(255, 224, 168, 0.08) 38%, transparent 66%)`
  })

  // Zero-flash video fade-in + seamless loop crossfade
  useEffect(() => {
    const video = videoRef.current
    if (!video || prefersReduced) return

    video.loop = false
    video.playbackRate = VIDEO_RATE

    const fadeIn = () => {
      phaseRef.current = 'in'
      setVideoOpacity(1)
    }

    const revealWhenPainted = () => {
      if (phaseRef.current !== 'idle') return
      const run = () => {
        if (phaseRef.current !== 'idle') return
        fadeIn()
      }
      if (typeof video.requestVideoFrameCallback === 'function') {
        video.requestVideoFrameCallback(() => requestAnimationFrame(run))
      } else {
        requestAnimationFrame(() => requestAnimationFrame(run))
      }
    }

    const play = () => {
      video.playbackRate = VIDEO_RATE
      video.play().catch(() => {})
    }

    const onTimeUpdate = () => {
      if (phaseRef.current !== 'play') return
      const dur = video.duration
      if (!Number.isFinite(dur) || dur < FADE_SEC + 0.4) return
      const remaining = (dur - video.currentTime) / Math.max(video.playbackRate, 0.1)
      if (remaining <= FADE_SEC) {
        phaseRef.current = 'out'
        setVideoOpacity(0)
      }
    }

    const onTransitionEnd = (e) => {
      if (e.propertyName !== 'opacity' || e.target !== video) return
      if (phaseRef.current === 'out') {
        video.currentTime = 0.06
        video.playbackRate = VIDEO_RATE
        video.play().catch(() => {})
        requestAnimationFrame(() => fadeIn())
        return
      }
      if (phaseRef.current === 'in') {
        phaseRef.current = 'play'
      }
    }

    play()
    if (!video.paused && video.readyState >= 2) revealWhenPainted()

    video.addEventListener('canplay', play)
    video.addEventListener('playing', revealWhenPainted)
    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('transitionend', onTransitionEnd)

    return () => {
      video.removeEventListener('canplay', play)
      video.removeEventListener('playing', revealWhenPainted)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('transitionend', onTransitionEnd)
    }
  }, [prefersReduced])

  function handleBookMove(e) {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    rawX.set(Math.max(-0.5, Math.min(0.5, nx)))
    rawY.set(Math.max(-0.5, Math.min(0.5, ny)))
  }

  function handleBookLeave() {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <>
      <section ref={sectionRef} className={styles.heroSection} aria-labelledby="hero-headline">
        {/* Plane 0: Clean Watermark-Free Video + Instant Poster */}
        <motion.div
          className={styles.heroMediaLayer}
          style={prefersReduced ? undefined : { scale: videoScale }}
        >
          <img
            src="/videos/en/hero-clean-poster.webp"
            alt=""
            className={styles.heroPoster}
            fetchPriority="high"
            decoding="async"
          />
          {!prefersReduced && (
            <video
              ref={videoRef}
              className={styles.heroVideo}
              style={{ opacity: videoOpacity }}
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src="/videos/en/hero-clean.mp4" type="video/mp4" />
            </video>
          )}
          <div className={styles.heroScrim} />
        </motion.div>

        {/* Plane 1: Real-time 3D Depth Particle Field */}
        <AmbientEmbers3D className={styles.heroCanvas} />

        {/* Plane 2: Recessed Architectural Watermark */}
        <div className={styles.heroWatermarkLayer} aria-hidden="true">
          <motion.span
            className={styles.heroWatermarkWord}
            style={prefersReduced ? undefined : { x: watermarkX }}
          >
            REBUILD
          </motion.span>
        </div>

        {/* Plane 3: Foreground Editorial Copy + Interactive 3D Hardcover Book */}
        <div className={styles.heroGrid}>
          <div>
            <div className={styles.heroEyebrow}>
              <span className={styles.heroEyebrowLine} />
              <span>Official English Edition · ISBN {BOOK_EN.isbnPaperback}</span>
            </div>

            <h1 id="hero-headline" className={styles.heroHeadline}>
              She Left. You Broke.
              <br />
              <span className={styles.heroHeadlineItalic}>Now Rebuild Stronger.</span>
            </h1>

            <p className={styles.heroSubtext}>
              A raw, faith-based recovery manual for betrayed men. Eleven chapters, Scripture, and the complete unabridged audiobook included.
            </p>

            <div className={styles.heroCtaRow}>
              <EnBuyButton label="Get Instant Access ($24.99)" variant="primary" />
              <a
                href={BOOK_EN.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.btnGhost}
              >
                <span>Paperback on Amazon</span>
                <ExternalLink size={15} strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Interactive 3D Hardcover Object with Alpha Occlusion Layering */}
          <motion.div
            className={styles.bookStageOuter}
            style={prefersReduced ? undefined : { y: bookScrollY }}
          >
            <div className={styles.bookPerspectiveFloor} aria-hidden="true" />

            <motion.div
              className={styles.bookTiltCard}
              onPointerMove={handleBookMove}
              onPointerLeave={handleBookLeave}
              style={
                prefersReduced
                  ? undefined
                  : {
                      rotateX: tiltRotateX,
                      rotateY: tiltRotateY,
                    }
              }
            >
              <motion.div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transformStyle: 'preserve-3d',
                  rotateY: prefersReduced ? 0 : bookScrollRotateY,
                }}
              >
                <img
                  src="/books/en/book-front.png"
                  alt="How to Overcome the Pain of Being Replaced by Someone Else by Gilberto de Souza"
                  width={500}
                  height={500}
                  className={styles.bookImage3D}
                />
                {!prefersReduced && (
                  <motion.div
                    className={styles.bookGlint}
                    style={{ background: glintBg }}
                    aria-hidden="true"
                  />
                )}
              </motion.div>
            </motion.div>

            <motion.div
              className={styles.bookFloorShadow}
              style={prefersReduced ? undefined : { x: shadowX }}
              aria-hidden="true"
            />

            <div className={styles.bookStageBar}>
              <span className={styles.bookStageMeta}>PDF eBook + Full MP3 Audio</span>
              <button
                type="button"
                className={styles.lookInsideBtn}
                onClick={() => setPreviewOpen(true)}
              >
                <BookOpen size={13} strokeWidth={1.75} />
                <span>Read Ch. 1</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <ChapterPreviewModal open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </>
  )
}
