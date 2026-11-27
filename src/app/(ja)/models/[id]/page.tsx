import { ModelDetailPage } from '@/components/pages/ModelDetailPage'
import { pageMetadata } from '@/app/_meta'

export const revalidate = 60

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  return pageMetadata('ja', 'modelDetail', '/models/' + id)
}

export default async function ModelDetailPageJa({ params }: Props) {
  const { id } = await params
  return <ModelDetailPage lang="ja" id={id} />
}
