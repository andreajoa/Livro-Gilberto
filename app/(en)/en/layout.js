import { jsonLdEn } from '@/src/lib/seoData'

export const metadata = {
  title: 'How to Overcome the Pain of Being Replaced by Someone Else | Book & Audiobook for Betrayed Men',
  description: 'A raw, faith-based recovery manual by Gilberto de Souza for men healing from betrayal, infidelity, and being replaced. Eleven chapters with Scripture, prayer, and full MP3 audiobook. Instant access in the US, Canada, UK, Australia & New Zealand.',
  keywords: [
    'how to get over being cheated on',
    'book for men after infidelity',
    'betrayal recovery for men',
    'Christian book for divorced men',
    'wife left me for another man',
    'healing after betrayal for men',
    'overcome being replaced by another man',
    'Christian men infidelity recovery book',
    'audiobook for betrayed men',
    'Gilberto de Souza',
  ],
  authors: [{ name: 'Gilberto de Souza', url: 'https://www.amazon.com/author/gilbertosouza' }],
  creator: 'Gilberto de Souza',
  publisher: 'Gilberto de Souza',
  category: 'Christian Living & Men\'s Recovery',
  alternates: {
    canonical: '/en',
    languages: {
      'pt-BR': '/',
      en: '/en',
      'en-US': '/en',
      'en-CA': '/en',
      'en-GB': '/en',
      'en-AU': '/en',
      'en-NZ': '/en',
      es: '/es',
      'x-default': '/en',
    },
  },
  openGraph: {
    type: 'book',
    siteName: 'Gilberto de Souza',
    title: 'How to Overcome the Pain of Being Replaced by Someone Else',
    description: 'Eleven chapters with Scripture, prayer, and full audiobook for men rebuilding after betrayal. Instant access across the US, Canada, UK, Australia & New Zealand.',
    url: '/en',
    locale: 'en_US',
    alternateLocale: ['en_CA', 'en_GB', 'en_AU', 'en_NZ'],
    images: [
      {
        url: '/images/en/book-studio.webp',
        width: 960,
        height: 960,
        alt: 'How to Overcome the Pain of Being Replaced by Someone Else by Gilberto de Souza',
      },
      {
        url: '/books/en/book-front.png',
        width: 500,
        height: 500,
        alt: 'Book cover: How to Overcome the Pain of Being Replaced by Someone Else',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Overcome the Pain of Being Replaced by Someone Else',
    description: 'A raw, faith-based book + full audiobook for men rebuilding after betrayal and rejection.',
    images: ['/images/en/book-studio.webp'],
  },
}

export default function EnLayout({ children }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdEn) }} />
      {children}
    </>
  )
}
