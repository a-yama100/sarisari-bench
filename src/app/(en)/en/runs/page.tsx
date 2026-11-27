import { RunsPage } from '@/components/pages/RunsPage'
import { pageMetadata } from '@/app/_meta'

export const revalidate = 60

export const metadata = pageMetadata('en', 'runs', '/runs')

export default function RunsPageEn() {
  return <RunsPage lang="en" />
}
