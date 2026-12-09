"use client"

import { Suspense } from 'react'
import dynamic from 'next/dynamic'
import { LeadProvider } from '@/src/context/LeadContext'
import CRMTracker from '@/src/components/CRMTracker'

const WebsiteBehaviorTracker = dynamic(
  () => import('@/src/components/WebsiteBehaviorTracker'),
  { ssr: false }
)

const AIChatbotEN = dynamic(
  () => import('@/src/components/AIChatbotEN'),
  { ssr: false }
)

export default function EnProviders({ children }) {
  return (
    <LeadProvider>
      <Suspense fallback={null}>
        <WebsiteBehaviorTracker />
        <CRMTracker language="en" />
      </Suspense>
      {children}
      <AIChatbotEN lang="en" variant="editorial" />
    </LeadProvider>
  )
}
