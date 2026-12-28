'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface LearningSiteData {
  id?: string
  title: string
  subject: string
  description?: string | null
  url: string
}

export default function LearningSiteForm({ site }: { site?: LearningSiteData }) {
  const router = useRouter()
  const isEditing = Boolean(site?.id)

  const [title, setTitle] = useState(site?.title || '')
  const [subject, setSubject] = useState(site?.subject || '')
  const [description, setDescription] = useState(site?.description || '')
  const [url, setUrl] = useState(site?.url || '')
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    if (!title.trim()) { alert('請輸入標題'); return }
    if (!subject.trim()) { alert('請輸入學科分類'); return }
    if (!url.trim()) { alert('請輸入連結網址'); return }

    setIsSaving(true)
    const payload = {
      title,
      subject,
      description: description || null,
      url,
    }

    const res = await fetch(
      isEditing ? `/api/learning-sites/${site!.id}` : '/api/learning-sites',
      {
        method: isEditing ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    )

    if (res.ok) {
      router.push('/admin/learning-sites')
      router.refresh()
    } else {
      alert('儲存失敗，請重試')
      setIsSaving(false)
    }
  }

  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-6 flex flex-col gap-5 max-w-xl">
      <div>
        <label className="block text-sm font-medium text-neutral-600 mb-2">標題 *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="例如：財報書"
          className="w-full px-4 py-2 bg-white border border-neutral-300 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-600 mb-2">學科分類 *</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="例如：財務、經濟、會計、薩克斯風"
          className="w-full px-4 py-2 bg-white border border-neutral-300 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
        />
        <p className="text-xs text-neutral-400 mt-1.5">自由輸入，同名會自動歸類在同一組</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-600 mb-2">簡介</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="例如：越看越醒腦的財報書"
          className="w-full px-4 py-2 bg-white border border-neutral-300 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-600 mb-2">連結網址 *</label>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://claude.ai/public/artifacts/..."
          className="w-full px-4 py-2 bg-white border border-neutral-300 rounded-lg text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
        />
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
        <button
          type="button"
          onClick={() => router.push('/admin/learning-sites')}
          disabled={isSaving}
          className="px-4 py-2 text-neutral-600 bg-white border border-neutral-300 rounded-lg hover:bg-neutral-50"
        >
          取消
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="px-5 py-2.5 bg-[var(--accent)] text-white rounded-lg hover:bg-[var(--accent-hover)] transition-colors text-sm font-medium disabled:opacity-50"
        >
          {isSaving ? '儲存中...' : '儲存'}
        </button>
      </div>
    </div>
  )
}
