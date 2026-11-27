import { LeaderboardPage } from '@/components/pages/LeaderboardPage'
import { pageMetadata } from '@/app/_meta'

export const revalidate = 60

export const metadata = pageMetadata('en', 'leaderboard', '/leaderboard')

export default function LeaderboardPageEn() {
  return <LeaderboardPage lang="en" />
}
