import { RunDetailPage } from '@/components/pages/RunDetailPage'
import { pageMetadata } from '@/app/_meta'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  return pageMetadata('en', 'runDetail', '/runs/' + id)
}

export default async function RunDetailPageEn({ params }: Props) {
  const { id } = await params
  return <RunDetailPage lang="en" id={id} />
}
