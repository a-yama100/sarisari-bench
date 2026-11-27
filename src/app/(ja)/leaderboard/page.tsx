import { LeaderboardPage } from '@/components/pages/LeaderboardPage'
import { pageMetadata } from '@/app/_meta'

export const revalidate = 60

export const metadata = pageMetadata('ja', 'leaderboard', '/leaderboard')

export default function LeaderboardPageJa() {
  return <LeaderboardPage lang="ja" />
}
