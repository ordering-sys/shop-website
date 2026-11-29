import 'server-only'
import { getPublicPricing } from '@/lib/public-pricing'
import type { PublicPricing } from '@/lib/pricing-types'

/**
 * Shares one pricing read across all visitors for a short time, so a burst of
 * page views (or a flood) costs at most one database round trip per TTL.
 * Admin price changes show up within TTL_MS. A failed read is not cached.
 */
const TTL_MS = 30_000

let cached: { value: PublicPricing; expiresAt: number } | null = null
let inflight: Promise<PublicPricing> | null = null

export async function getCachedPublicPricing(): Promise<PublicPricing> {
  const now = Date.now()
  if (cached && cached.expiresAt > now) return cached.value
  if (!inflight) {
    inflight = getPublicPricing()
      .then(value => {
        if (!value.unavailable) cached = { value, expiresAt: Date.now() + TTL_MS }
        return value
      })
      .finally(() => { inflight = null })
  }
  return inflight
}
