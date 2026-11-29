"use client"
import { useRef, useEffect } from 'react'

export default function HeroVideo() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const tryPlay = async () => {
      try {
        video.muted = true
        video.playsInline = true
        await video.play()
      } catch (err) {
        setTimeout(() => {
          video.muted = true
          video.play().catch(() => {})
        }, 1000)
      }
    }

    tryPlay()

    const handleEnded = () => {
      video.currentTime = 0
      video.play().catch(() => {})
    }
    video.addEventListener('ended', handleEnded)

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        video.play().catch(() => {})
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      video.removeEventListener('ended', handleEnded)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <section style={{
      position: 'relative',
      width: '100%',
      height: '100vh',
      minHeight: 700,
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#0a0a0a'
    }}>
      {/* VÍDEO EM LOOP */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        webkit-playsinline="true"
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: 1
        }}
      >
        <source src="/videos/superacao-hero.mp4" type="video/mp4" />
      </video>

      {/* OVERLAY ESCURO SUAVE */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.4) 50%, rgba(10,10,10,0.7) 100%)',
        zIndex: 2
      }} />

      {/* HEADLINE - Layout Clean e Elegante */}
      <div style={{
        position: 'relative',
        zIndex: 3,
        textAlign: 'center',
        padding: '0 8vw',
        maxWidth: 1000,
        margin: '0 auto'
      }}>
        {/* Marca do autor - pequena e discreta */}
        <div style={{
          fontSize: 11,
          letterSpacing: 8,
          color: '#D4A574',
          fontWeight: 600,
          textTransform: 'uppercase',
          marginBottom: 40,
          fontFamily: "'Inter', sans-serif",
          opacity: 0.9
        }}>
          Gilberto de Souza
        </div>

        {/* Headline principal - tipografia elegante */}
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: 'clamp(32px, 5.5vw, 68px)',
          lineHeight: 1.15,
          color: '#ffffff',
          margin: 0,
          letterSpacing: -0.5,
          textShadow: '0 2px 20px rgba(0,0,0,0.5)'
        }}>
          Você consegue imaginar como{' '}
          <span style={{ 
            color: '#D4A574', 
            fontStyle: 'italic', 
            fontWeight: 400,
            display: 'block',
            margin: '8px 0'
          }}>
            sua vida seria
          </span>
          se a dor deixasse de controlar você?
        </h1>
      </div>
    </section>
  )
}
