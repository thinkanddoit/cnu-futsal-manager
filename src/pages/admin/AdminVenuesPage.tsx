import { useEffect, useState } from 'react'
import { getVenues, addVenue, updateVenue, deleteVenue } from '../../services/venues'
import { Venue } from '../../types'

export default function AdminVenuesPage() {
  const [venues, setVenues] = useState<Venue[]>([])
  const [loading, setLoading] = useState(true)
  const [editTarget, setEditTarget] = useState<Venue | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Venue | null>(null)
  const [showAdd, setShowAdd] = useState(false)
  const [form, setForm] = useState({ name: '', naverMapUrl: '' })
  const [submitting, setSubmitting] = useState(false)

  async function reload() {
    setLoading(true)
    setVenues(await getVenues())
    setLoading(false)
  }

  useEffect(() => { reload() }, [])

  function openEdit(v: Venue) {
    setEditTarget(v)
    setForm({ name: v.name, naverMapUrl: v.naverMapUrl })
  }

  function openAdd() {
    setShowAdd(true)
    setForm({ name: '', naverMapUrl: '' })
  }

  async function handleSave() {
    if (!form.name.trim()) return
    setSubmitting(true)
    try {
      if (editTarget) {
        await updateVenue(editTarget.id, form.name.trim(), form.naverMapUrl.trim())
        setEditTarget(null)
      } else {
        await addVenue(form.name.trim(), form.naverMapUrl.trim())
        setShowAdd(false)
      }
      await reload()
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    await deleteVenue(deleteTarget.id)
    setDeleteTarget(null)
    await reload()
  }

  const isOpen = showAdd || editTarget !== null

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 w-full max-w-sm space-y-4">
            <h2 className="font-bold text-lg dark:text-white">{editTarget ? '경기장 수정' : '경기장 추가'}</h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200 block mb-1">경기장 이름</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="예: CNU 실내 체육관"
                  className="w-full border dark:border-gray-600 rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-200 block mb-1">네이버 지도 URL</label>
                <input
                  type="url"
                  value={form.naverMapUrl}
                  onChange={(e) => setForm((p) => ({ ...p, naverMapUrl: e.target.value }))}
                  placeholder="https://naver.me/..."
                  className="w-full border dark:border-gray-600 rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => { setShowAdd(false); setEditTarget(null) }}
                className="flex-1 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm font-medium"
              >
                취소
              </button>
              <button
                onClick={handleSave}
                disabled={!form.name.trim() || submitting}
                className="flex-1 py-2 rounded-lg bg-blue-900 dark:bg-amber-500 text-white text-sm font-semibold disabled:opacity-50"
              >
                {submitting ? '저장 중...' : '저장'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-5 w-full max-w-sm space-y-4">
            <h2 className="font-bold text-lg dark:text-white">경기장 삭제</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              <strong>{deleteTarget.name}</strong>을(를) 삭제하시겠습니까?<br />
              기존 경기의 장소명은 변경되지 않습니다.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm font-medium"
              >
                취소
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2 rounded-lg bg-red-500 text-white text-sm font-semibold"
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold dark:text-white">경기장 관리</h1>
          <button
            onClick={openAdd}
            className="bg-blue-900 dark:bg-amber-500 text-white text-sm px-4 py-2 rounded-lg font-semibold"
          >
            + 추가
          </button>
        </div>

        {loading ? (
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-2" />
                <div className="h-3 bg-gray-100 dark:bg-gray-600 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : venues.length === 0 ? (
          <p className="text-center text-gray-400 dark:text-gray-500 py-8 text-sm">등록된 경기장이 없습니다.</p>
        ) : (
          <ul className="space-y-3">
            {venues.map((v) => (
              <li key={v.id} className="bg-white dark:bg-gray-800 rounded-lg shadow dark:shadow-none dark:ring-1 dark:ring-gray-700 p-4">
                <p className="font-semibold dark:text-white mb-1">{v.name}</p>
                {v.naverMapUrl ? (
                  <a
                    href={v.naverMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-blue-600 dark:text-amber-400 underline break-all"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {v.naverMapUrl}
                  </a>
                ) : (
                  <p className="text-xs text-gray-400 dark:text-gray-500">지도 링크 없음</p>
                )}
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => openEdit(v)}
                    className="text-sm px-3 py-1 rounded-full font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
                  >
                    수정
                  </button>
                  <button
                    onClick={() => setDeleteTarget(v)}
                    className="text-sm px-3 py-1 rounded-full font-medium bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                  >
                    삭제
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
