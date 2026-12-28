import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { Plus, Edit, GraduationCap } from 'lucide-react'
import LearningSiteDeleteButton from '@/components/learning-sites/LearningSiteDeleteButton'

export default async function AdminLearningSitesPage() {
  const sites = await prisma.learningSite.findMany({
    orderBy: [{ subject: 'asc' }, { order: 'asc' }, { createdAt: 'desc' }],
  })

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <GraduationCap className="h-7 w-7 text-[var(--accent)]" />
          <h1 className="text-3xl font-bold text-neutral-900">學習工具箱管理</h1>
        </div>
        <Link
          href="/admin/learning-sites/new"
          className="flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          新增學習網站
        </Link>
      </div>

      {sites.length === 0 ? (
        <div className="text-center py-20 bg-neutral-50 rounded-xl border border-neutral-200">
          <GraduationCap className="h-12 w-12 text-neutral-300 mx-auto mb-3" />
          <p className="text-neutral-400 mb-4">尚無學習網站</p>
          <Link
            href="/admin/learning-sites/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors text-sm"
          >
            <Plus className="h-4 w-4" />
            新增第一個學習網站
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-400 uppercase tracking-wider">標題</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-400 uppercase tracking-wider">學科</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-neutral-400 uppercase tracking-wider">連結</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-neutral-400 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {sites.map((site) => (
                <tr key={site.id} className="hover:bg-neutral-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-neutral-800">{site.title}</td>
                  <td className="px-6 py-4 text-sm text-[var(--accent)]">{site.subject}</td>
                  <td className="px-6 py-4 text-sm text-neutral-400 max-w-xs truncate">
                    <a href={site.url} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)] hover:underline">
                      {site.url}
                    </a>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end items-center gap-3">
                      <Link
                        href={`/admin/learning-sites/${site.id}/edit`}
                        className="text-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </Link>
                      <LearningSiteDeleteButton id={site.id} title={site.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
