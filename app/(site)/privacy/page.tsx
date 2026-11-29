import type { Metadata } from 'next'
import { connection } from 'next/server'
import { getCachedPublicPricing } from '@/lib/public-pricing-cached'
import { privacyPolicy } from '@/lib/legal-content'
import { LegalContent } from '@/components/marketing/LegalContent'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Bok Tou collects, uses, and protects information for shop owners and the guests who order through our QR ordering system.',
}

export default async function PrivacyPage() {
  await connection()
  const { contactEmail } = await getCachedPublicPricing()
  return <LegalContent doc={privacyPolicy} other="terms" contactEmail={contactEmail} />
}
