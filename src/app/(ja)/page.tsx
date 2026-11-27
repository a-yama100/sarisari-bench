import { HomePage } from '@/components/pages/HomePage'
import { pageMetadata } from '@/app/_meta'

export const revalidate = 86400 // 24 hours

export const metadata = pageMetadata('ja', 'home', '/')

export default function HomePageJa() {
  return <HomePage lang="ja" />
}
