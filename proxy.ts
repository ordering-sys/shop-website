import { NextResponse, type NextRequest } from 'next/server'
import { clientIp, createRateLimiter } from './lib/rate-limit'

// Page requests per visitor IP per minute. Generous on purpose: one person
// browsing sends a handful; a shared office or café Wi-Fi shares one IP.
const pageLimit = createRateLimiter(120, 60_000)

/**
 * Per-request Content-Security-Policy with a nonce. Next.js reads the nonce from the
 * request's CSP header and applies it to its own inline scripts; the root layout
 * applies it to the theme boot script.
 */
export function proxy(request: NextRequest) {
  const limited = pageLimit(clientIp(request.headers))
  if (!limited.ok) {
    return new NextResponse('Too many requests. Please wait a moment and try again.', {
      status: 429,
      headers: { 'Retry-After': String(limited.retryAfter), 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
    })
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString('base64')
  const isDev = process.env.NODE_ENV !== 'production'

  const csp = [
    `default-src 'self'`,
    // 'strict-dynamic' lets nonce-approved scripts load Next.js chunks. Dev needs eval for HMR.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
    // Components use inline style attributes (motion, accents), so inline styles stay allowed.
    `style-src 'self' 'unsafe-inline'`,
    `img-src 'self' data: blob: https://*.supabase.co https://*.r2.dev`,
    `font-src 'self' data:`,
    `connect-src 'self'${isDev ? ' ws: wss:' : ''}`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'self'`,
    `frame-ancestors 'none'`,
    ...(isDev ? [] : ['upgrade-insecure-requests']),
  ].join('; ')

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('Content-Security-Policy', csp)

  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set('Content-Security-Policy', csp)
  return response
}

export const config = {
  matcher: [
    // Skip static assets and prefetches; they don't need a fresh nonce.
    {
      source: '/((?!_next/static|_next/image|favicon.ico|apple-icon.png).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}
