import Link from 'next/link'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { prisma } from '@/lib/prisma'

export const metadata = {
  title: '學習工具箱 | My Blog',
  description: 'Claude 製作的各學科學習、複習網站',
}

const SUBJECT_COLORS = ['var(--accent)', 'var(--emerald)', 'var(--purple)', 'var(--sky)']

export default async function LearningSitesPage() {
  const sites = await prisma.learningSite.findMany({
    orderBy: [{ subject: 'asc' }, { order: 'asc' }, { createdAt: 'desc' }],
  })

  const subjects = [...new Set(sites.map((s) => s.subject))]
  const grouped = subjects.map((subject, i) => ({
    subject,
    color: SUBJECT_COLORS[i % SUBJECT_COLORS.length],
    sites: sites.filter((s) => s.subject === subject),
  }))

  return (
    <div className="container mx-auto px-4 py-12" style={{ maxWidth: 1100 }}>
      <Link
        href="/knowledge"
        className="inline-flex items-center gap-2 text-neutral-400 hover:text-[var(--accent)] transition-colors mb-6 text-sm"
      >
        ← 返回知識管理
      </Link>

      <div className="mb-10">
        <h1 className="text-4xl font-bold text-neutral-900 tracking-tight">學習工具箱</h1>
        <p className="text-base text-neutral-500 mt-3">Claude 製作的各學科學習、複習網站</p>
      </div>

      {grouped.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-neutral-200/70 shadow-sm">
          <GraduationCap className="h-12 w-12 text-neutral-300 mx-auto mb-3" />
          <p className="text-neutral-400">尚無學習網站</p>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {grouped.map((group) => (
            <section key={group.subject}>
              <h2 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full"
                  style={{ background: group.color }}
                />
                {group.subject}
              </h2>
              <div className="grid md:grid-cols-3 gap-4">
                {group.sites.map((site) => (
                  <a
                    key={site.id}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mod-card"
                    style={{ '--card-color': group.color } as React.CSSProperties}
                  >
                    <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 6px', letterSpacing: '-.01em' }}>
                      {site.title}
                    </p>
                    {site.description && (
                      <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.55, margin: 0 }}>
                        {site.description}
                      </p>
                    )}
                    <div style={{
                      marginTop: 14, fontSize: 11, color: group.color, fontWeight: 600,
                      display: 'flex', alignItems: 'center', gap: 4,
                    }}>
                      前往學習 <ArrowUpRight size={11} />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
