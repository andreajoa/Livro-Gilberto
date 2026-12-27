import Link from 'next/link'
import { EnNavbar } from '@/src/components/en/EnInteractiveUI'
import styles from '@/src/components/en/HomeEN.module.css'

export const metadata = {
  title: 'Privacy Policy | Gilberto de Souza',
  description: 'Privacy Policy for gilberto-souza.com/en covering digital book orders, email delivery, and data rights across the US, Canada, UK, Australia, and New Zealand.',
  alternates: { canonical: '/en/privacy' },
}

export default function EnPrivacyPage() {
  return (
    <div className={styles.pageRoot}>
      <EnNavbar />
      <main style={{ paddingTop: 112, paddingBottom: 96 }}>
        <article className={styles.containerNarrow}>
          <p className={styles.heroEyebrow}>
            <span className={styles.heroEyebrowLine} />
            <span>Legal · English Edition</span>
          </p>
          <h1 className={styles.sectionHeading}>Privacy Policy</h1>
          <p style={{ fontSize: 13, fontFamily: 'var(--en-mono)', color: 'var(--en-ink-muted)', marginBottom: 36 }}>
            Last updated: December 8, 2026
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, fontSize: 16, lineHeight: 1.8, color: 'var(--en-ink-soft)' }}>
            <section>
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 24, color: 'var(--en-ink)', marginBottom: 8 }}>1. Information We Collect</h2>
              <p>When you purchase the digital edition of &ldquo;How to Overcome the Pain of Being Replaced by Someone Else,&rdquo; we collect only the information needed to fulfill your order and provide support: your name, email address, and transaction confirmation from Stripe. We never see or store your credit card number on our servers.</p>
            </section>
            <section>
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 24, color: 'var(--en-ink)', marginBottom: 8 }}>2. How We Use Your Information</h2>
              <p>Your email address is used to deliver your PDF eBook and MP3 audiobook access links immediately after purchase, process 30-day money-back guarantee requests, and answer support messages you initiate.</p>
            </section>
            <section>
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 24, color: 'var(--en-ink)', marginBottom: 8 }}>3. Payment Security &amp; Third Parties</h2>
              <p>With your permission, the Meta Pixel shares page and content views, URLs, IP addresses and browser identifiers with Meta for ad measurement and personalized advertising. Select Cookies and then Decline on the home page to withdraw consent.</p>
              <p>All payments are encrypted and processed by Stripe. If you choose to purchase the printed paperback on Amazon or Barnes &amp; Noble, your transaction is governed by their respective privacy policies.</p>
            </section>
            <section>
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 24, color: 'var(--en-ink)', marginBottom: 8 }}>4. International Privacy Rights (US, CA, UK, AU, NZ)</h2>
              <p>Whether you reside in the United States, Canada, the United Kingdom, Australia, New Zealand, or elsewhere, you may request access to, correction of, or deletion of your personal contact details at any time by contacting us via our <Link href="/en/contact" style={{ color: '#E59A2E' }}>English Contact page</Link>.</p>
            </section>
          </div>

          <div style={{ marginTop: 44 }}>
            <Link href="/en" className={styles.btnGhost}>Back to Book Page</Link>
          </div>
        </article>
      </main>
    </div>
  )
}
