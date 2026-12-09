"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight, Menu, X, Globe, ShieldCheck } from 'lucide-react'
import { trackCRMEvent } from '@/src/components/CRMTracker'
import { BOOK_EN, CHAPTER_ONE_EXCERPT } from '@/src/lib/enBookData'
import styles from './HomeEN.module.css'

export function EnBuyButton({ label = `Get Instant Access ($${BOOK_EN.priceUsd})`, variant = 'primary', fullWidth = false }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 220, damping: 18 })
  const sy = useSpring(my, { stiffness: 220, damping: 18 })

  const handleClick = async () => {
    try {
      await trackCRMEvent('checkout_open', {
        language: 'en',
        metadata: { product: 'digital_bundle', price: 24.99, currency: 'USD' },
      })
    } catch {
      // Proceed to checkout even if analytics request is unavailable locally
    }
    window.location.href = BOOK_EN.checkoutUrl
  }

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14
    mx.set(dx)
    my.set(dy)
  }

  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x: sx, y: sy, width: fullWidth ? '100%' : undefined }}
      className={variant === 'nav' ? styles.navCta : styles.btnPrimary}
    >
      <span>{label}</span>
      <ArrowRight size={variant === 'nav' ? 14 : 16} strokeWidth={2} />
    </motion.button>
  )
}

export function EnNavbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const navItems = [
    { label: '11 Chapters', href: '#chapters' },
    { label: 'The Author', href: '#author' },
    { label: 'Formats', href: '#formats' },
    { label: 'Free Guides', href: '/en/guides' },
    { label: 'FAQ', href: '#faq' },
  ]

  return (
    <>
      <header className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ''}`}>
        <div className={styles.navInner}>
          <Link href="/en" className={styles.brandLink}>
            <span className={styles.brandMark}>GS</span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>Gilberto de Souza</span>
              <span className={styles.brandSub}>Official Book</span>
            </span>
          </Link>

          <nav className={styles.navLinks} aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.navActions}>
            <Link href="/es" className={styles.langLink} title="Spanish Edition">
              ES
            </Link>
            <Link href="/" className={styles.langLink} title="Portuguese Edition">
              PT
            </Link>
            <span className={styles.navCtaDesktopWrap}>
              <EnBuyButton label="Get Instant Access ($24.99)" variant="nav" />
            </span>
            <button
              type="button"
              className={styles.mobileMenuBtn}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.mobileDrawer}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.mobileDrawerLink}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div style={{ display: 'flex', gap: 10, paddingTop: 6 }}>
              <Link href="/es" className={styles.langLink} style={{ display: 'inline-block' }} onClick={() => setOpen(false)}>
                Español
              </Link>
              <Link href="/" className={styles.langLink} style={{ display: 'inline-block' }} onClick={() => setOpen(false)}>
                Português
              </Link>
            </div>
            <div style={{ marginTop: 8 }} onClick={() => setOpen(false)}>
              <EnBuyButton label="Get Instant Access ($24.99)" fullWidth />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function RegionalAvailabilityBar() {
  const [code, setCode] = useState('US')
  const selected = BOOK_EN.targetCountries.find((c) => c.code === code) || BOOK_EN.targetCountries[0]

  return (
    <div className={styles.regionStrip}>
      <div className={styles.regionTabs} role="tablist" aria-label="Select country availability">
        {BOOK_EN.targetCountries.map((country) => (
          <button
            key={country.code}
            type="button"
            role="tab"
            aria-selected={country.code === code}
            onClick={() => setCode(country.code)}
            className={`${styles.regionTab} ${country.code === code ? styles.regionTabActive : ''}`}
          >
            {country.code} · {country.name}
          </button>
        ))}
      </div>
      <div className={styles.regionInfo}>
        <Globe size={13} strokeWidth={1.75} style={{ display: 'inline', marginRight: 6, verticalAlign: '-2px', color: '#E59A2E' }} />
        <strong>{selected.name}:</strong> Instant eBook + MP3 Audiobook download ($24.99 USD, {selected.currency} via Stripe, Apple Pay &amp; Google Pay).
      </div>
    </div>
  )
}

export function ChapterPreviewModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.modalBackdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ch1-modal-title"
        >
          <motion.div
            className={styles.modalSheet}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className={styles.modalClose} onClick={onClose} aria-label="Close preview">
              <X size={18} strokeWidth={1.75} />
            </button>

            <div style={{ fontFamily: 'var(--en-mono)', fontSize: 11, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#E59A2E', marginBottom: 10 }}>
              Book Excerpt · Chapter 1
            </div>
            <h3 id="ch1-modal-title" style={{ fontFamily: 'var(--en-serif)', fontSize: 32, fontWeight: 600, color: '#F4EFE6', marginBottom: 22, lineHeight: 1.12 }}>
              The Impact
            </h3>

            {CHAPTER_ONE_EXCERPT.map((paragraph, idx) => (
              <p
                key={idx}
                className={`${styles.excerptPara} ${idx === 0 ? styles.excerptParaFirst : ''}`}
              >
                {paragraph}
              </p>
            ))}

            <div style={{ marginTop: 28, paddingTop: 22, borderTop: '1px solid rgba(244,239,230,0.12)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#B5AFA4' }}>
                <ShieldCheck size={16} strokeWidth={1.75} color="#E59A2E" />
                <span>30-day money-back guarantee · eBook + Audiobook</span>
              </div>
              <EnBuyButton label="Get Instant Access ($24.99)" variant="primary" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function EnMobileStickyBar() {
  return (
    <div className={styles.mobileStickyBar}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#F4EFE6' }}>eBook + Full Audiobook</div>
        <div style={{ fontSize: 11.5, color: '#E59A2E', fontFamily: 'var(--en-mono)' }}>$24.99 USD · Instant Access</div>
      </div>
      <EnBuyButton label="Get Access" variant="nav" />
    </div>
  )
}
