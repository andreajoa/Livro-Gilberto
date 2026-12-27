import MetaConsent from '../MetaConsent'
import '../globals.css'

export const metadata = {
  metadataBase: new URL('https://www.gilberto-souza.com'),
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ backgroundColor: '#0D1B3E', color: '#FFFFFF', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {children}
        <MetaConsent lang="es" />
      </body>
    </html>
  )
}
