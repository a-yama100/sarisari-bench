import { RunDetailPage } from '@/components/pages/RunDetailPage'
import { pageMetadata } from '@/app/_meta'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  return pageMetadata('ja', 'runDetail', '/runs/' + id)
}

export default async function RunDetailPageJa({ params }: Props) {
  const { id } = await params
  return <RunDetailPage lang="ja" id={id} />
}
