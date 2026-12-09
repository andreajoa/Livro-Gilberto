"use client"

import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { BookOpen, ChevronDown } from 'lucide-react'
import { CHAPTER_PHASES, BOOK_EN } from '@/src/lib/enBookData'
import { ChapterPreviewModal, EnBuyButton } from './EnInteractiveUI'
import styles from './HomeEN.module.css'

const KINETIC_LINE =
  'When a man is replaced by another, it is not just a relationship that ends. You wake up, and before your feet hit the floor, the weight is already in your chest.'

function KineticWord({ word, index, total, progress, highlight }) {
  const start = (index / total) * 0.72
  const end = Math.min(1, start + 0.14)
  const opacity = useTransform(progress, [start, end], [0.22, 1])

  return (
    <motion.span
      className={styles.kineticWord}
      style={{
        opacity,
        color: highlight ? '#E59A2E' : '#F4EFE6',
      }}
    >
      {word}
    </motion.span>
  )
}

export function SpiralCinemaAct() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const targetTimeRef = useRef(0)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Scroll-driven clip-path wipe reveal for the breaking-point cinema frame
  const clipInset = useTransform(scrollYProgress, [0.05, 0.52], [18, 0])
  const clipPath = useTransform(clipInset, (v) => `inset(${v}% 0% ${v}% 0%)`)
  const frameScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0])
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0.04, 1])

  // Lerped playhead scrubbing tied to scroll progress (scroll-craft scrub pattern)
  useEffect(() => {
    const video = videoRef.current
    if (!video || prefersReduced) return

    let rafId = 0
    let seeking = false
    let current = 0

    const onSeeked = () => {
      seeking = false
    }
    video.addEventListener('seeked', onSeeked)

    const unsub = scrollYProgress.on('change', (latest) => {
      if (Number.isFinite(video.duration) && video.duration > 0.2) {
        targetTimeRef.current = latest * (video.duration - 0.12)
      }
    })

    const tick = () => {
      rafId = requestAnimationFrame(tick)
      if (!Number.isFinite(video.duration) || video.duration <= 0.2) return
      const target = targetTimeRef.current
      current += (target - current) * 0.16
      if (!seeking && Math.abs(video.currentTime - current) > 0.03) {
        seeking = true
        try {
          video.currentTime = current
        } catch {
          seeking = false
        }
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      unsub()
      cancelAnimationFrame(rafId)
      video.removeEventListener('seeked', onSeeked)
    }
  }, [scrollYProgress, prefersReduced])

  const words = KINETIC_LINE.split(' ')
  const highlightSet = new Set(['replaced', 'ends.', 'weight', 'chest.'])

  return (
    <section ref={sectionRef} className={styles.spiralSection} aria-label="Chapter 1 opening">
      <div className={styles.spiralSticky}>
        <div className={styles.spiralSplit}>
          <div>
            <p className={styles.heroEyebrow} style={{ marginBottom: 16 }}>
              <span className={styles.heroEyebrowLine} />
              <span>From Chapter 1 · The Impact</span>
            </p>
            <p className={styles.kineticQuote}>
              {words.map((w, i) =>
                prefersReduced ? (
                  <span
                    key={i}
                    className={styles.kineticWord}
                    style={{ color: highlightSet.has(w.replace(',', '')) ? '#E59A2E' : '#F4EFE6' }}
                  >
                    {w}
                  </span>
                ) : (
                  <KineticWord
                    key={i}
                    word={w}
                    index={i}
                    total={words.length}
                    progress={scrollYProgress}
                    highlight={highlightSet.has(w.replace(',', ''))}
                  />
                )
              )}
            </p>
            <p className={styles.spiralCaption}>
              That is why generic breakup advice fails. Being replaced hits your identity, your trust, and your sleep all at once. This manual begins right inside that exact silence.
            </p>
          </div>

          <motion.div
            className={styles.cinemaFrameWrap}
            style={prefersReduced ? undefined : { clipPath }}
          >
            <motion.div
              style={{
                width: '100%',
                height: '100%',
                scale: prefersReduced ? 1 : frameScale,
              }}
            >
              {prefersReduced ? (
                <img
                  src="/videos/en/breaking-point-poster.webp"
                  alt="The breaking point scene"
                  className={styles.cinemaVideo}
                />
              ) : (
                <video
                  ref={videoRef}
                  src="/videos/en/breaking-point-clean.mp4"
                  poster="/videos/en/breaking-point-poster.webp"
                  muted
                  playsInline
                  preload="auto"
                  className={styles.cinemaVideo}
                />
              )}
            </motion.div>
            <div className={styles.cinemaOverlayBar}>
              <span className={styles.cinemaLabel}>The Moment the Spiral Starts</span>
              <div className={styles.cinemaProgressTrack} aria-hidden="true">
                <motion.div
                  className={styles.cinemaProgressFill}
                  style={{ scaleX: prefersReduced ? 1 : progressScaleX }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function ChaptersRoadmapAct() {
  const wrapRef = useRef(null)
  const [activePhase, setActivePhase] = useState('all')
  const [openChapter, setOpenChapter] = useState('01')
  const [previewOpen, setPreviewOpen] = useState(false)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start 75%', 'end 75%'],
  })

  const spineLength = useTransform(scrollYProgress, [0, 1], [0.05, 1])

  const visiblePhases =
    activePhase === 'all'
      ? CHAPTER_PHASES
      : CHAPTER_PHASES.filter((p) => p.id === activePhase)

  return (
    <>
      <section id="chapters" ref={wrapRef} className={styles.chaptersSection} aria-labelledby="chapters-overview">
        <div className={styles.container}>
          <div className={styles.chaptersHeader}>
            <div>
              <h2 id="chapters-overview" className={styles.sectionHeading}>
                Eleven chapters. One clear path out of the spiral.
              </h2>
              <p className={styles.sectionLead}>
                Every chapter opens with Scripture and closes with prayer and practical &ldquo;Let&rsquo;s Reflect&rdquo; exercises you can act on the same night.
              </p>
            </div>

            <div className={styles.phaseTabs} role="tablist" aria-label="Filter chapters by phase">
              <button
                type="button"
                role="tab"
                aria-selected={activePhase === 'all'}
                onClick={() => setActivePhase('all')}
                className={`${styles.phaseTab} ${activePhase === 'all' ? styles.phaseTabActive : ''}`}
              >
                All 11 Chapters
              </button>
              {CHAPTER_PHASES.map((phase) => (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={activePhase === phase.id}
                  onClick={() => setActivePhase(phase.id)}
                  className={`${styles.phaseTab} ${activePhase === phase.id ? styles.phaseTabActive : ''}`}
                >
                  Phase {phase.roman}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.roadmapLayout}>
            {/* Self-drawing architectural SVG spine (js-scroll-effects #07) */}
            <div className={styles.spineCol} aria-hidden="true">
              <svg className={styles.spineSvg} viewBox="0 0 24 600" preserveAspectRatio="none">
                <line x1="12" y1="0" x2="12" y2="600" stroke="rgba(244,239,230,0.12)" strokeWidth="1" />
                <motion.line
                  x1="12"
                  y1="0"
                  x2="12"
                  y2="600"
                  stroke="#E59A2E"
                  strokeWidth="2"
                  style={{ pathLength: prefersReduced ? 1 : spineLength }}
                />
              </svg>
            </div>

            <div>
              {visiblePhases.map((phase) => (
                <div key={phase.id} className={styles.phaseGroup}>
                  <div className={styles.phaseBanner}>
                    <div>
                      <div className={styles.phaseLabel}>{phase.label}</div>
                      <h3 className={styles.phaseTitle}>{phase.heading}</h3>
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--en-ink-soft)', maxWidth: '46ch' }}>
                      {phase.summary}
                    </p>
                  </div>

                  <div className={styles.chapterRows}>
                    {phase.chapters.map((ch) => {
                      const isOpen = openChapter === ch.num
                      return (
                        <div
                          key={ch.num}
                          className={`${styles.chapterItem} ${isOpen ? styles.chapterItemActive : ''}`}
                        >
                          <button
                            type="button"
                            className={styles.chapterTrigger}
                            aria-expanded={isOpen}
                            onClick={() => setOpenChapter(isOpen ? '' : ch.num)}
                          >
                            <span className={styles.chapterNum}>CH {ch.num}</span>
                            <span className={styles.chapterName}>{ch.title}</span>
                            <ChevronDown
                              size={18}
                              strokeWidth={1.75}
                              style={{
                                color: isOpen ? '#E59A2E' : '#847E73',
                                transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.22s ease',
                              }}
                            />
                          </button>

                          {/* Keep full chapter copy in DOM for SEO/GEO/RAG while animating cleanly */}
                          <div
                            className={styles.chapterBody}
                            style={{ display: isOpen ? 'block' : 'none' }}
                          >
                            <p>{ch.focus}</p>
                            <p className={styles.chapterPractice}>Includes: {ch.practice}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}

              <div
                style={{
                  marginTop: 32,
                  padding: '24px 26px',
                  background: 'var(--en-surface)',
                  border: '1px solid var(--en-border-strong)',
                  borderRadius: 2,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 18,
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--en-serif)', fontSize: 22, fontWeight: 600, color: 'var(--en-ink)' }}>
                    Want to read before you decide?
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--en-ink-soft)', marginTop: 4 }}>
                    Read the opening excerpt from Chapter 1 right now, free.
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <button
                    type="button"
                    className={styles.btnGhost}
                    onClick={() => setPreviewOpen(true)}
                  >
                    <BookOpen size={16} strokeWidth={1.75} />
                    <span>Read Chapter 1 Excerpt</span>
                  </button>
                  <EnBuyButton label={`Get Instant Access ($${BOOK_EN.priceUsd})`} variant="primary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChapterPreviewModal open={previewOpen} onClose={() => setPreviewOpen(false)} />
    </>
  )
}

export function BrotherhoodInterludeAct() {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const mediaY = useTransform(scrollYProgress, [0, 1], [-45, 45])

  return (
    <section ref={ref} className={styles.cinemaInterlude} aria-labelledby="brotherhood-heading">
      <motion.div
        className={styles.interludeMedia}
        style={prefersReduced ? undefined : { y: mediaY }}
      >
        {prefersReduced ? (
          <img
            src="/videos/en/brotherhood-poster.webp"
            alt=""
            className={styles.cinemaVideo}
          />
        ) : (
          <video
            src="/videos/en/brotherhood-clean.mp4"
            poster="/videos/en/brotherhood-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className={styles.cinemaVideo}
            aria-hidden="true"
          />
        )}
      </motion.div>
      <div className={styles.interludeScrim} />

      <div className={styles.interludeContent}>
        <h2 id="brotherhood-heading" className={styles.interludeHeading}>
          You are not the only man trying to{' '}
          <span className={styles.heroHeadlineItalic}>stand back up.</span>
        </h2>
        <p className={styles.interludeText}>
          Men across the United States, Canada, the UK, Australia, and New Zealand carry this exact silence alone. Recovery starts when you stop pretending you are fine and follow a steady, grounded plan.
        </p>
        <EnBuyButton label={`Get Instant Access ($${BOOK_EN.priceUsd})`} variant="primary" />
      </div>
    </section>
  )
}
