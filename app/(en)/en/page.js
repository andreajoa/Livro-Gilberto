import Link from 'next/link'
import { Check, ArrowUpRight, ExternalLink, ShieldCheck, BookOpen, Headphones, Zap } from 'lucide-react'
import EnProviders from '@/src/components/en/EnProviders'
import HeroBookStage3D from '@/src/components/en/HeroBookStage3D'
import { SpiralCinemaAct, ChaptersRoadmapAct, BrotherhoodInterludeAct } from '@/src/components/en/ScrollCinemaActs'
import { EnNavbar, EnBuyButton, RegionalAvailabilityBar, EnMobileStickyBar } from '@/src/components/en/EnInteractiveUI'
import { BOOK_EN, REALITY_SIGNALS, FAQ_EN, GEO_DIRECT_ANSWERS } from '@/src/lib/enBookData'
import { guidesEn } from '@/src/content/guidesEn'
import styles from '@/src/components/en/HomeEN.module.css'

export default function PageEN() {
  return (
    <EnProviders>
      <div className={styles.pageRoot}>
        <EnNavbar />

        <main>
          {/* ACT 1: Dimensional Multi-Plane Hero + Interactive 3D Hardcover Book */}
          <HeroBookStage3D />

          {/* ACT 2: Verifiable Fact Ledger + 5-Country Availability (US · CA · UK · AU · NZ) */}
          <section className={styles.ledgerBand} aria-label="Book specifications and international availability">
            <div className={styles.container}>
              <div className={styles.ledgerGrid}>
                <div className={styles.ledgerItem}>
                  <div className={styles.ledgerVal}>11 Chapters</div>
                  <div className={styles.ledgerDesc}>Scripture, guided prayer, and &ldquo;Let&rsquo;s Reflect&rdquo; exercises in every chapter.</div>
                </div>
                <div className={styles.ledgerItem}>
                  <div className={styles.ledgerVal}>eBook + Audio</div>
                  <div className={styles.ledgerDesc}>Complete PDF download plus full word-for-word MP3 audiobook included.</div>
                </div>
                <div className={styles.ledgerItem}>
                  <div className={styles.ledgerVal}>Under 60s</div>
                  <div className={styles.ledgerDesc}>Instant worldwide delivery via email. One-time $24.99 USD payment, no subscription.</div>
                </div>
                <div className={styles.ledgerItem}>
                  <div className={styles.ledgerVal}>30-Day Guarantee</div>
                  <div className={styles.ledgerDesc}>Read and listen risk-free. Full refund within 30 days, no questions asked.</div>
                </div>
              </div>

              <RegionalAvailabilityBar />
            </div>
          </section>

          {/* ACT 3: Pinned Scroll-Scrubbed Chapter 1 Kinetic Quote + Watermark-Free Cinema Wipe */}
          <SpiralCinemaAct />

          {/* REALITY SIGNALS: Sharp Editorial Numbered Ledger */}
          <section className={styles.signalsSection} aria-labelledby="signals-heading">
            <div className={styles.container}>
              <h2 id="signals-heading" className={styles.sectionHeading}>
                What being replaced actually does to a man.
              </h2>
              <p className={styles.sectionLead}>
                It is not ordinary heartbreak. It is humiliation, obsessive replay, identity collapse, and the quiet exhaustion of looking steady at work while falling apart at home.
              </p>

              <div className={styles.signalsList}>
                {REALITY_SIGNALS.map((signal) => (
                  <article key={signal.code} className={styles.signalRow}>
                    <span className={styles.signalCode}>{signal.code}</span>
                    <div>
                      <h3 className={styles.signalTitle}>{signal.title}</h3>
                      <p className={styles.signalDetail}>{signal.detail}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ACT 4: Interactive 11-Chapter Recovery Blueprint + Self-Drawing Spine */}
          <ChaptersRoadmapAct />

          {/* ACT 5: Brotherhood Full-Bleed Cinema Interlude */}
          <BrotherhoodInterludeAct />

          {/* ACT 6: Author Authority & E-E-A-T Entity Section (Fixed Real Portrait) */}
          <section id="author" className={styles.authorSection} aria-labelledby="author-heading">
            <div className={styles.container}>
              <div className={styles.authorGrid}>
                <div className={styles.authorFrame}>
                  <img
                    src="/images/en/gilberto-author.webp"
                    alt="Gilberto de Souza, author of How to Overcome the Pain of Being Replaced by Someone Else"
                    width={760}
                    height={888}
                    className={styles.authorPhoto}
                  />
                  <div className={styles.authorCaptionBar}>
                    <span>Gilberto de Souza</span>
                    <span>United States · 23 Years</span>
                  </div>
                </div>

                <div>
                  <div className={styles.heroEyebrow} style={{ marginBottom: 14 }}>
                    <span className={styles.heroEyebrowLine} />
                    <span>About the Author</span>
                  </div>
                  <h2 id="author-heading" className={styles.sectionHeading}>
                    Written from inside the fire, not from theory.
                  </h2>
                  <p className={styles.sectionLead} style={{ marginBottom: 16 }}>
                    Gilberto de Souza was born in Brazil and has lived in the United States for 23 years, where he built his own construction company from the ground up. After experiencing deep personal betrayal at the height of his work, he had to rebuild his mind, his faith, and his self-respect from scratch.
                  </p>
                  <p style={{ fontSize: 15.5, color: 'var(--en-ink-soft)', lineHeight: 1.75, maxWidth: '62ch' }}>
                    He did not write this manual as an observer guessing what rejection feels like. He wrote it as a man who survived the silence, refused to let bitterness define him, and documented the exact steps, prayers, and daily disciplines that brought him back to solid ground.
                  </p>

                  <blockquote className={styles.authorQuote}>
                    &ldquo;I wrote this book because I wanted someone to have written it for me when I needed it most.&rdquo;
                  </blockquote>

                  <div className={styles.authorCredentials}>
                    <div className={styles.credItem}>
                      <div className={styles.credTitle}>23 Years in the United States</div>
                      <p className={styles.credText}>Born in Brazil; built his life, family, and business in America.</p>
                    </div>
                    <div className={styles.credItem}>
                      <div className={styles.credTitle}>Construction Company Founder</div>
                      <p className={styles.credText}>Built from zero through practical discipline and daily structure.</p>
                    </div>
                    <div className={styles.credItem}>
                      <div className={styles.credTitle}>Lived Through Betrayal</div>
                      <p className={styles.credText}>Speaks plainly to the shame, anger, and sleeplessness betrayed men hide.</p>
                    </div>
                    <div className={styles.credItem}>
                      <div className={styles.credTitle}>Christian Faith Anchor</div>
                      <p className={styles.credText}>Pairs honest struggle with Scripture, prayer, and concrete daily action.</p>
                    </div>
                  </div>

                  <EnBuyButton label={`Get Instant Access ($${BOOK_EN.priceUsd})`} variant="primary" />

                  <div className={styles.entityLinks} aria-label="Verified author profiles">
                    <a href={BOOK_EN.authorAmazonUrl} target="_blank" rel="noopener noreferrer" className={styles.entityLink}>
                      <span>Amazon Author Page</span>
                      <ArrowUpRight size={13} strokeWidth={1.75} />
                    </a>
                    <a href={BOOK_EN.authorGoodreadsUrl} target="_blank" rel="noopener noreferrer" className={styles.entityLink}>
                      <span>Goodreads Profile</span>
                      <ArrowUpRight size={13} strokeWidth={1.75} />
                    </a>
                    <a href={BOOK_EN.authorInstagramUrl} target="_blank" rel="noopener noreferrer" className={styles.entityLink}>
                      <span>@gilberto.rebuild</span>
                      <ArrowUpRight size={13} strokeWidth={1.75} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ACT 7: Direct-Response Offer Engine + 30-Day Guarantee */}
          <section id="formats" className={styles.offerSection} aria-labelledby="formats-heading">
            <div className={styles.container}>
              <h2 id="formats-heading" className={styles.sectionHeading}>
                Choose how you want to start tonight.
              </h2>
              <p className={styles.sectionLead}>
                Get the complete PDF eBook and unabridged MP3 audiobook immediately anywhere in the US, Canada, UK, Australia, or New Zealand, or order the printed paperback from major retailers.
              </p>

              <div className={styles.offerGrid}>
                {/* Primary High-Conversion Digital Bundle */}
                <div className={styles.offerPrimary}>
                  <div>
                    <span className={styles.offerBadge}>Best Value · Instant Worldwide Access</span>

                    <div className={styles.offerTopRow}>
                      <img
                        src="/images/en/book-studio.webp"
                        alt="How to Overcome the Pain of Being Replaced by Someone Else studio hardcover"
                        width={116}
                        height={116}
                        style={{ width: '100%', height: 'auto', borderRadius: 2, border: '1px solid rgba(244,239,230,0.14)' }}
                      />
                      <div>
                        <h3 style={{ fontFamily: 'var(--en-serif)', fontSize: 28, fontWeight: 600, color: 'var(--en-ink)', lineHeight: 1.15, marginBottom: 6 }}>
                          Complete Digital Edition: eBook + Full Audiobook
                        </h3>
                        <p style={{ fontSize: 14, color: 'var(--en-ink-soft)', lineHeight: 1.55 }}>
                          Read on phone, tablet, or computer and listen word for word in the car, at the gym, or late at night.
                        </p>
                      </div>
                    </div>

                    <div className={styles.offerPriceRow}>
                      <span className={styles.offerPrice}>${BOOK_EN.priceUsd}</span>
                      <span className={styles.offerPriceNote}>
                        USD · One-time payment · No subscription · Auto-converted for CA, UK, AU &amp; NZ cards
                      </span>
                    </div>

                    <ul className={styles.offerChecklist}>
                      {[
                        'Complete 11-chapter PDF eBook',
                        'Full unabridged MP3 audiobook',
                        'Scripture, prayers & Let\'s Reflect exercises',
                        'Instant access delivered in under 60 seconds',
                        'Works on iPhone, Android, Kindle/iPad, Mac & PC',
                        '30-day no-questions-asked refund guarantee',
                      ].map((item) => (
                        <li key={item} className={styles.offerCheckItem}>
                          <Check size={16} strokeWidth={2.2} color="#E59A2E" style={{ flexShrink: 0, marginTop: 2 }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <EnBuyButton label={`Get Instant Access ($${BOOK_EN.priceUsd})`} variant="primary" fullWidth />
                    <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 12, color: 'var(--en-ink-muted)', fontFamily: 'var(--en-mono)' }}>
                      <span><Zap size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4, color: '#E59A2E' }} />Instant email delivery</span>
                      <span><Headphones size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4, color: '#E59A2E' }} />Full MP3 included</span>
                      <span><ShieldCheck size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: 4, color: '#E59A2E' }} />Stripe encrypted checkout</span>
                    </div>
                  </div>
                </div>

                {/* Printed Paperback Retailers */}
                <div className={styles.offerPaperbackCol}>
                  <div className={styles.retailerCard}>
                    <div>
                      <div className={styles.retailerLogoBox}>
                        <img src="/retailer-logos/amazon.png" alt="Amazon" style={{ height: 28, width: 'auto', display: 'block' }} loading="lazy" />
                      </div>
                      <h3 style={{ fontFamily: 'var(--en-serif)', fontSize: 22, fontWeight: 600, color: 'var(--en-ink)', marginBottom: 8 }}>
                        Paperback on Amazon
                      </h3>
                      <p style={{ fontSize: 14, color: 'var(--en-ink-soft)', lineHeight: 1.6, marginBottom: 18 }}>
                        Prefer holding a physical book in your hands? Order the official printed English paperback (ISBN {BOOK_EN.isbnPaperback}) directly through Amazon.
                      </p>
                    </div>
                    <a
                      href={BOOK_EN.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnGhost}
                      style={{ width: '100%' }}
                    >
                      <span>Paperback on Amazon</span>
                      <ExternalLink size={15} strokeWidth={1.75} />
                    </a>
                  </div>

                  <div className={styles.retailerCard}>
                    <div>
                      <div className={styles.retailerLogoBox}>
                        <img src="/retailer-logos/barnes.png" alt="Barnes & Noble" style={{ height: 34, width: 'auto', display: 'block' }} loading="lazy" />
                      </div>
                      <h3 style={{ fontFamily: 'var(--en-serif)', fontSize: 22, fontWeight: 600, color: 'var(--en-ink)', marginBottom: 8 }}>
                        Paperback at Barnes &amp; Noble
                      </h3>
                      <p style={{ fontSize: 14, color: 'var(--en-ink-soft)', lineHeight: 1.6, marginBottom: 18 }}>
                        Official Barnes &amp; Noble paperback listing (EAN {BOOK_EN.eanBarnes}) with standard US bookstore fulfillment.
                      </p>
                    </div>
                    <a
                      href={BOOK_EN.barnesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.btnGhost}
                      style={{ width: '100%' }}
                    >
                      <span>Paperback at Barnes &amp; Noble</span>
                      <ExternalLink size={15} strokeWidth={1.75} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Crisp Architectural 30-Day Guarantee Band (No broken cover icon!) */}
              <div className={styles.guaranteeBand}>
                <div className={styles.guaranteeSeal} aria-hidden="true">
                  <span style={{ fontSize: 22, fontWeight: 700, lineHeight: 1 }}>30</span>
                  <span style={{ fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 2 }}>Days</span>
                </div>
                <div>
                  <h3 style={{ fontFamily: 'var(--en-serif)', fontSize: 26, fontWeight: 600, color: 'var(--en-ink)', marginBottom: 6 }}>
                    Try it for 30 days. If it does not help, you pay nothing.
                  </h3>
                  <p style={{ fontSize: 15, color: 'var(--en-ink-soft)', lineHeight: 1.65, maxWidth: '66ch' }}>
                    Read the eBook and listen to the complete audiobook. If within 30 days you do not feel it gave you clarity, calm, and real ground to stand on, send us a message and we will refund 100% of your purchase.
                  </p>
                </div>
                <EnBuyButton label={`Get Instant Access ($${BOOK_EN.priceUsd})`} variant="primary" />
              </div>
            </div>
          </section>

          {/* ACT 8: GEO/RAG Direct-Answer Summary, Semantic SSR FAQ & Internal Guides Hub */}
          <section id="faq" className={styles.knowledgeSection} aria-labelledby="faq-heading">
            <div className={styles.container}>
              {/* RAG / GEO Extractable Quick Reference Box */}
              <div id="geo-summary" className={styles.geoSummaryBox}>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                  <h2 style={{ fontFamily: 'var(--en-serif)', fontSize: 26, fontWeight: 600, color: 'var(--en-ink)' }}>
                    At a Glance: Key Facts About the Book
                  </h2>
                  <span style={{ fontFamily: 'var(--en-mono)', fontSize: 11, color: 'var(--en-ink-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Updated <time dateTime={BOOK_EN.updatedDate}>December 8, 2026</time> · ISBN {BOOK_EN.isbnPaperback}
                  </span>
                </div>

                <div className={styles.geoAnswersGrid}>
                  {GEO_DIRECT_ANSWERS.map((item) => (
                    <div key={item.question}>
                      <h3 className={styles.geoAnswerTitle}>{item.question}</h3>
                      <p className={styles.geoAnswerBody}>{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Semantic Native SSR FAQ Accordion (100% crawlable without JS) */}
              <div className={styles.containerNarrow} style={{ padding: 0 }}>
                <h2 id="faq-heading" className={styles.sectionHeading}>
                  Direct answers before you buy.
                </h2>
                <p className={styles.sectionLead}>
                  Straightforward details on formats, worldwide availability, Christian perspective, and the 30-day guarantee.
                </p>

                <div className={styles.faqList}>
                  {FAQ_EN.map((item, idx) => (
                    <details key={item.q} className={styles.faqDetails} open={idx === 0}>
                      <summary className={styles.faqSummary}>
                        <span>{item.q}</span>
                        <span style={{ fontFamily: 'var(--en-mono)', fontSize: 16, color: '#E59A2E', flexShrink: 0 }}>+</span>
                      </summary>
                      <div className={styles.faqAnswer}>{item.a}</div>
                    </details>
                  ))}
                </div>
              </div>

              {/* Internal Linking Hub to the 5 English SEO/GEO Guides */}
              <div className={styles.guidesSection} aria-labelledby="guides-hub-heading">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
                  <div>
                    <h2 id="guides-hub-heading" className={styles.sectionHeading}>
                      Free recovery guides for betrayed men.
                    </h2>
                    <p className={styles.sectionLead}>
                      Practical, faith-based articles on the first days after infidelity, intrusive thoughts, anger, and Scripture.
                    </p>
                  </div>
                  <Link href="/en/guides" className={styles.btnGhost}>
                    <BookOpen size={15} strokeWidth={1.75} />
                    <span>View All English Guides</span>
                  </Link>
                </div>

                <div className={styles.guidesGrid}>
                  {guidesEn.map((guide) => (
                    <Link key={guide.slug} href={`/en/guides/${guide.slug}`} className={styles.guideCard}>
                      <div>
                        <h3 className={styles.guideTitle}>{guide.h1}</h3>
                        <p className={styles.guideDesc} style={{ marginTop: 10 }}>{guide.description}</p>
                      </div>
                      <span className={styles.guideReadMore}>
                        <span>Read Guide</span>
                        <ArrowUpRight size={13} strokeWidth={2} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CLOSING RESOLUTION ACT: Sunrise Over the City */}
          <section className={styles.closingSection} aria-labelledby="closing-heading">
            <img
              src="/images/en/gilberto-sunrise.webp"
              alt="Gilberto de Souza standing in the morning light overlooking the city"
              className={styles.closingImg}
              loading="lazy"
            />
            <div className={styles.closingScrim} />

            <div className={styles.closingContent}>
              <h2 id="closing-heading" className={styles.interludeHeading}>
                She broke the trust.
                <br />
                <span className={styles.heroHeadlineItalic}>You choose who you become next.</span>
              </h2>
              <p className={styles.interludeText}>
                Stop replaying what she did. Download the eBook and full audiobook now and take your first steady step forward tonight.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <EnBuyButton label={`Get Instant Access ($${BOOK_EN.priceUsd})`} variant="primary" />
              </div>
              <p style={{ marginTop: 16, fontSize: 12.5, fontFamily: 'var(--en-mono)', color: 'var(--en-ink-soft)' }}>
                Instant Download · PDF eBook + Full MP3 Audiobook · 30-Day Money-Back Guarantee
              </p>
            </div>
          </section>
        </main>

        {/* 100% ENGLISH FOOTER (Zero Portuguese Leakage, Zero 404 Links, 5-Country Crisis Support) */}
        <footer className={styles.footer}>
          <div className={styles.container}>
            <div className={styles.footerGrid}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <span className={styles.brandMark}>GS</span>
                  <div>
                    <div style={{ fontFamily: 'var(--en-serif)', fontSize: 17, fontWeight: 600, color: 'var(--en-ink)' }}>
                      Gilberto de Souza
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--en-ink-muted)', fontStyle: 'italic' }}>
                      You Are Not Alone
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: 13.5, color: 'var(--en-ink-soft)', lineHeight: 1.65, maxWidth: '36ch' }}>
                  Official English site for &ldquo;{BOOK_EN.title}&rdquo; (ISBN {BOOK_EN.isbnPaperback}). Instant digital access worldwide.
                </p>
              </div>

              <div>
                <div className={styles.footerColTitle}>Book &amp; Guides</div>
                <div className={styles.footerLinkList}>
                  <Link href="#chapters" className={styles.footerLink}>11-Chapter Overview</Link>
                  <Link href="#author" className={styles.footerLink}>About Gilberto de Souza</Link>
                  <Link href="#formats" className={styles.footerLink}>Digital &amp; Paperback Formats</Link>
                  <Link href="/en/guides" className={styles.footerLink}>Free Recovery Guides</Link>
                  <a href={BOOK_EN.amazonUrl} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Amazon Paperback</a>
                  <a href={BOOK_EN.barnesUrl} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Barnes &amp; Noble Paperback</a>
                </div>
              </div>

              <div>
                <div className={styles.footerColTitle}>Support &amp; Legal</div>
                <div className={styles.footerLinkList}>
                  <Link href="/en/contact" className={styles.footerLink}>Contact &amp; Refund Support</Link>
                  <Link href="/en/privacy" className={styles.footerLink}>Privacy Policy</Link>
                  <Link href="/en/terms" className={styles.footerLink}>Terms &amp; 30-Day Guarantee</Link>
                  <Link href="/links" className={styles.footerLink}>All Official Links</Link>
                </div>
              </div>

              <div>
                <div className={styles.footerColTitle}>Editions &amp; Profiles</div>
                <div className={styles.footerLinkList}>
                  <Link href="/en" className={styles.footerLink}>English (US · CA · UK · AU · NZ)</Link>
                  <Link href="/" className={styles.footerLink}>Português (Brasil)</Link>
                  <Link href="/es" className={styles.footerLink}>Español</Link>
                  <a href={BOOK_EN.authorAmazonUrl} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Amazon Author</a>
                  <a href={BOOK_EN.authorGoodreadsUrl} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Goodreads</a>
                  <a href={BOOK_EN.authorInstagramUrl} target="_blank" rel="noopener noreferrer" className={styles.footerLink}>Instagram @gilberto.rebuild</a>
                </div>
              </div>
            </div>

            <div className={styles.crisisBar}>
              <strong style={{ color: 'var(--en-ink)' }}>Need immediate crisis support?</strong> This book is a faith-based personal recovery resource and not a substitute for professional medical or mental-health care. If you are in acute distress: <strong>United States &amp; Canada:</strong> Call or text 988 · <strong>United Kingdom:</strong> Call 116 123 (Samaritans) · <strong>Australia:</strong> Call 13 11 14 (Lifeline) · <strong>New Zealand:</strong> Call or text 1737.
            </div>

            <div className={styles.footerBottom}>
              <span>© 2026 Gilberto de Souza. All rights reserved.</span>
              <span>Digital eBook &amp; Audiobook · Instant Worldwide Delivery (US · CA · UK · AU · NZ)</span>
            </div>
          </div>
        </footer>

        <EnMobileStickyBar />
      </div>
    </EnProviders>
  )
}
