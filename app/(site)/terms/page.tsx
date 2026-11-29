import type { Metadata } from 'next'
import { connection } from 'next/server'
import { getCachedPublicPricing } from '@/lib/public-pricing-cached'
import { termsConditions } from '@/lib/legal-content'
import { LegalContent } from '@/components/marketing/LegalContent'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'The terms for using the Bok Tou website and QR ordering service, for shop owners and guests.',
}

export default async function TermsPage() {
  await connection()
  const { contactEmail } = await getCachedPublicPricing()
  return <LegalContent doc={termsConditions} other="privacy" contactEmail={contactEmail} />
}
