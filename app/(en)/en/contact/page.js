import Link from 'next/link'
import { Mail, ShieldCheck, ArrowUpRight } from 'lucide-react'
import { EnNavbar, EnBuyButton } from '@/src/components/en/EnInteractiveUI'
import { BOOK_EN } from '@/src/lib/enBookData'
import styles from '@/src/components/en/HomeEN.module.css'

export const metadata = {
  title: 'Contact & Reader Support | Gilberto de Souza',
  description: 'Get support for your digital eBook and audiobook order, request a 30-day guarantee refund, or reach Gilberto de Souza\'s team.',
  alternates: { canonical: '/en/contact' },
}

export default function EnContactPage() {
  return (
    <div className={styles.pageRoot}>
      <EnNavbar />
      <main style={{ paddingTop: 112, paddingBottom: 96 }}>
        <div className={styles.containerNarrow}>
          <p className={styles.heroEyebrow}>
            <span className={styles.heroEyebrowLine} />
            <span>Reader Support · Worldwide</span>
          </p>
          <h1 className={styles.sectionHeading}>Contact &amp; Order Support</h1>
          <p className={styles.sectionLead} style={{ marginBottom: 40 }}>
            Need help accessing your PDF eBook or MP3 audiobook, or want to request a 30-day refund? Reach our reader support team directly.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 36 }}>
            <div className={styles.credItem} style={{ padding: 28 }}>
              <Mail size={20} strokeWidth={1.75} color="#E59A2E" style={{ marginBottom: 14 }} />
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 22, color: 'var(--en-ink)', marginBottom: 8 }}>Email Support</h2>
              <p className={styles.credText} style={{ marginBottom: 14 }}>
                For digital download links, receipt copies, or 30-day guarantee refunds, include the email used at checkout.
              </p>
              <a href="mailto:info@gilberto-souza.com?subject=English%20Edition%20Support" style={{ color: '#E59A2E', fontFamily: 'var(--en-mono)', fontSize: 13 }}>
                info@gilberto-souza.com
              </a>
              <p style={{ marginTop: 10, fontSize: 12.5, color: 'var(--en-ink-muted)' }}>
                Boston, Massachusetts · United States
              </p>
            </div>

            <div className={styles.credItem} style={{ padding: 28 }}>
              <ShieldCheck size={20} strokeWidth={1.75} color="#E59A2E" style={{ marginBottom: 14 }} />
              <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 22, color: 'var(--en-ink)', marginBottom: 8 }}>Official Channels</h2>
              <p className={styles.credText} style={{ marginBottom: 14 }}>
                Follow Gilberto&rsquo;s daily reflections for betrayed men or view verified author listings.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <a href={BOOK_EN.authorInstagramUrl} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                  Instagram @gilberto.rebuild <ArrowUpRight size={12} style={{ display: 'inline' }} />
                </a>
                <a href={BOOK_EN.authorAmazonUrl} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                  Amazon Author Page <ArrowUpRight size={12} style={{ display: 'inline' }} />
                </a>
                <a href={BOOK_EN.authorGoodreadsUrl} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>
                  Goodreads Author Profile <ArrowUpRight size={12} style={{ display: 'inline' }} />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.crisisBar} style={{ marginBottom: 36 }}>
            <strong style={{ color: 'var(--en-ink)' }}>In an emotional emergency?</strong> Please contact a free confidential crisis line right now: <strong>US &amp; Canada:</strong> Call or text 988 · <strong>UK:</strong> 116 123 (Samaritans) · <strong>Australia:</strong> 13 11 14 (Lifeline) · <strong>New Zealand:</strong> Call or text 1737.
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            <EnBuyButton label="Get Instant Access ($24.99)" variant="primary" />
            <Link href="/en" className={styles.btnGhost}>Back to Book Page</Link>
          </div>
        </div>
      </main>
    </div>
  )
}
