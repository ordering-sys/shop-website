import type { Metadata } from 'next'
import { connection } from 'next/server'
import { getCachedPublicPricing } from '@/lib/public-pricing-cached'
import { PricingContent } from '@/components/marketing/PricingContent'

export const metadata: Metadata = {
  title: 'Plans & services',
  description: 'Explore monthly QR ordering system plans and optional maintenance and support services for your café or restaurant.',
}

export default async function PricingPage() {
  // Read at request time so saves in the separate admin app need no shared cache invalidation.
  await connection()
  const pricing = await getCachedPublicPricing()
  return <PricingContent pricing={pricing} />
}
