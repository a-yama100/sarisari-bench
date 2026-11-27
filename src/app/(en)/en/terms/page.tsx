import { LegalPage } from '@/components/pages/LegalPage'
import { pageMetadata } from '@/app/_meta'

export const metadata = pageMetadata('en', 'terms', '/terms')

export default function LegalPageEn() {
  return <LegalPage lang="en" kind="terms" />
}
