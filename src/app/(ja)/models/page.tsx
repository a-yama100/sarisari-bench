import { ModelsPage } from '@/components/pages/ModelsPage'
import { pageMetadata } from '@/app/_meta'

export const revalidate = 60

export const metadata = pageMetadata('ja', 'models', '/models')

export default function ModelsPageJa() {
  return <ModelsPage lang="ja" />
}
