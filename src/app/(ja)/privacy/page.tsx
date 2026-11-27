import { LegalPage } from '@/components/pages/LegalPage'
import { pageMetadata } from '@/app/_meta'

export const metadata = pageMetadata('ja', 'privacy', '/privacy')

export default function LegalPageJa() {
  return <LegalPage lang="ja" kind="privacy" />
}
