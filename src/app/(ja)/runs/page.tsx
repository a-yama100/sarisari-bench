import { RunsPage } from '@/components/pages/RunsPage'
import { pageMetadata } from '@/app/_meta'

export const revalidate = 60

export const metadata = pageMetadata('ja', 'runs', '/runs')

export default function RunsPageJa() {
  return <RunsPage lang="ja" />
}
