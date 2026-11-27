import { ModelsPage } from '@/components/pages/ModelsPage'
import { pageMetadata } from '@/app/_meta'

export const revalidate = 60

export const metadata = pageMetadata('en', 'models', '/models')

export default function ModelsPageEn() {
  return <ModelsPage lang="en" />
}
