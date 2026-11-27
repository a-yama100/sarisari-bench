import { HomePage } from '@/components/pages/HomePage'
import { pageMetadata } from '@/app/_meta'

export const revalidate = 86400 // 24 hours

export const metadata = pageMetadata('en', 'home', '/')

export default function HomePageEn() {
  return <HomePage lang="en" />
}
