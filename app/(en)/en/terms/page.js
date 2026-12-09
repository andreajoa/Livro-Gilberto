import Link from 'next/link'
import { EnNavbar } from '@/src/components/en/EnInteractiveUI'
import styles from '@/src/components/en/HomeEN.module.css'

export const metadata = {
  title: 'Terms of Use & 30-Day Guarantee | Gilberto de Souza',
  description: 'Terms of purchase, instant digital delivery, copyright license, and 30-day no-questions-asked refund guarantee for gilberto-souza.com/en.',
  alternates: { canonical: '/en/terms' },
}

export default function EnTermsPage() {
  return (
    <div className={styles.pageRoot}>
      <EnNavbar />
      <main style={{ paddingTop: 112, paddingBottom: 96 }}>
        <article className={styles.containerNarrow}>
          <p className={styles.heroEyebrow}>
            <span className={styles.heroEyebrowLine} />
            <span>Legal · English Edition</span>
          </p>
          <h1 className={styles.sectionHeading}>Terms of Use &amp; 30-Day Guarantee</h1>
          <p style={{ fontSize: 13, fontFamily: 'var(--en-mono)', color: 'var(--en-ink-muted)', marginBottom: 36 }}>
            Last updated: December 8, 2026
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, fontSize: 16, lineHeight: 1.8, color: 'var(--en-ink-soft)' }}>
            <section>
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 24, color: 'var(--en-ink)', marginBottom: 8 }}>1. Digital Edition License</h2>
              <p>Purchasing the digital bundle ($24.99 USD one-time payment) grants you a personal, non-transferable license to download and use the PDF eBook and MP3 audiobook of &ldquo;How to Overcome the Pain of Being Replaced by Someone Else&rdquo; on your personal devices. Redistribution, resale, or public uploading of the files is prohibited.</p>
            </section>
            <section>
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 24, color: 'var(--en-ink)', marginBottom: 8 }}>2. Instant Delivery &amp; Currency</h2>
              <p>Access links are issued immediately after Stripe confirms payment. All direct digital transactions are billed in US Dollars ($24.99 USD). International cards from Canada, the United Kingdom, Australia, New Zealand, and worldwide are converted automatically by your card issuer.</p>
            </section>
            <section>
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 24, color: 'var(--en-ink)', marginBottom: 8 }}>3. 30-Day Money-Back Guarantee</h2>
              <p>If within 30 calendar days of your direct digital purchase on gilberto-souza.com you feel the book and audiobook did not help you, contact us through the <Link href="/en/contact" style={{ color: '#E59A2E' }}>Contact page</Link> with your order email for a full 100% refund back to your original payment method. Paperback orders placed on Amazon or Barnes &amp; Noble follow those retailers&rsquo; return policies.</p>
            </section>
            <section>
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 24, color: 'var(--en-ink)', marginBottom: 8 }}>4. Personal &amp; Pastoral Disclaimer</h2>
              <p>This book reflects the author&rsquo;s lived experience and Christian faith perspective. It is intended for personal encouragement and reflection and is not medical, psychiatric, or legal advice.</p>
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
