import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import LearningSiteForm from '@/components/learning-sites/LearningSiteForm'

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditLearningSitePage({ params }: Props) {
  const { id } = await params
  const site = await prisma.learningSite.findUnique({ where: { id } })
  if (!site) notFound()

  return (
    <div>
      <h1 className="text-3xl font-bold text-neutral-900 mb-6">編輯學習網站</h1>
      <LearningSiteForm site={site} />
    </div>
  )
}
