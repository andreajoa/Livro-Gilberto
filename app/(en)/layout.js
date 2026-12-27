import MetaConsent from '../MetaConsent'
import { Newsreader, DM_Sans, IBM_Plex_Mono } from 'next/font/google'
import '../globals.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-en-serif',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-en-sans',
  display: 'swap',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-en-mono',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://www.gilberto-souza.com'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}>
      <body style={{ backgroundColor: '#09090B', color: '#F4EFE6', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {children}
        <MetaConsent lang="en" />
      </body>
    </html>
  )
}
