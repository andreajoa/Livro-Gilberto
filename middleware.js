import { NextResponse } from 'next/server'

const VERIFICATION_PATHS = new Set([
  '/google7b3491b7f4ed7929.html',
  '/BingSiteAuth.xml',
  '/8a2dede813d3bcd57af82ec607251338.txt',
])

export function middleware(request) {
  const { pathname, search } = request.nextUrl

  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/.well-known/') ||
    VERIFICATION_PATHS.has(pathname) ||
    /^\/google[0-9a-z]+\.html$/i.test(pathname)
  ) {
    return NextResponse.next()
  }

  const rawHost = request.headers.get('x-forwarded-host') || request.headers.get('host') || ''
  const host = rawHost.split(',')[0].trim().split(':')[0].toLowerCase()

  if (host === 'gilberto-souza.com') {
    const target = new URL(`https://www.gilberto-souza.com${pathname}${search}`)
    return NextResponse.redirect(target, 301)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|api/|favicon.ico).*)'],
}
