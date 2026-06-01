import { useState } from 'react'
import { useAssets } from './hooks/useAssets'
import { useToast } from './hooks/useToast'
import { StatCard } from './components/StatCard'
import { AssetTable } from './components/AssetTable'
import { HistoryTable } from './components/HistoryTable'
import { CategoryManager } from './components/CategoryManager'
import { DetailPanel } from './components/DetailPanel'
import { AssetFormModal } from './components/AssetFormModal'
import { HistoryFormModal } from './components/HistoryFormModal'
import { Toast } from './components/Toast'
import { fmtVND, exportAssetsCSV } from './utils/format'

const TABS = ['📋 Tài sản', '🔧 Lịch sử bảo trì', '🗂️ Loại tài sản']
const EMPTY_ASSET_FORM   = { id: '', name: '', category: 'Máy tính', status: 'Kho', assignedTo: '', location: '', value: '', purchased: '', serial: '' }
const EMPTY_HISTORY_FORM = { type: 'Bảo trì', date: '', tech: '', desc: '', cost: '', result: 'Đang xử lý' }

export default function App() {
  const {
    assets, history, categories, loading, error,
    addAsset, updateAsset, deleteAsset,
    addHistory, updateHistory, deleteHistory,
    addCategory, updateCategory, deleteCategory,
    nextAssetId, nextHistoryId,
  } = useAssets()
  const { toast, showToast } = useToast()

  const [tab,             setTab]             = useState(0)
  const [filter,          setFilter]          = useState('Tất cả')
  const [search,          setSearch]          = useState('')
  const [selected,        setSelected]        = useState(null)
  const [showForm,        setShowForm]        = useState(false)
  const [editAssetId,     setEditAssetId]     = useState(null)
  const [form,            setForm]            = useState(EMPTY_ASSET_FORM)
  const [showHistoryForm, setShowHistoryForm] = useState(false)
  const [editHistoryRec,  setEditHistoryRec]  = useState(null) // null = add, object = edit
  const [historyAssetId,  setHistoryAssetId]  = useState('')
  const [hForm,           setHForm]           = useState(EMPTY_HISTORY_FORM)
  const [historyFilter,   setHistoryFilter]   = useState('Tất cả')

  // ── Derived ─────────────────────────────────────────────────
  const catNames = ['Tất cả', ...categories.map(c => c.name)]

  const filteredAssets = assets.filter(a =>
    (filter === 'Tất cả' || a.category === filter) &&
    (a.name.toLowerCase().includes(search.toLowerCase()) ||
     a.id.toLowerCase().includes(search.toLowerCase()) ||
     (a.assignedTo || '').toLowerCase().includes(search.toLowerCase()))
  )

  const allHistoryRecords = Object.entries(history)
    .flatMap(([assetId, records]) =>
      records.map(r => ({ ...r, assetId, assetName: assets.find(a => a.id === assetId)?.name || assetId }))
    )
    .sort((a, b) => b.date.localeCompare(a.date))

  const stats = {
    total:  assets.length,
    inUse:  assets.filter(a => a.status === 'Đang sử dụng').length,
    issues: assets.filter(a => a.status === 'Bảo trì' || a.status === 'Hỏng').length,
    value:  assets.reduce((s, a) => s + a.value, 0),
  }

  // ── Asset handlers ──────────────────────────────────────────
  const openAdd = () => {
    setForm({ ...EMPTY_ASSET_FORM, id: nextAssetId(), purchased: new Date().toISOString().slice(0, 10) })
    setEditAssetId(null)
    setShowForm(true)
  }

  const openEdit = (a) => {
    setForm({ ...a, value: String(a.value) })
    setEditAssetId(a.id)
    setShowForm(true)
    setSelected(null)
  }

  const handleSaveAsset = async () => {
    if (!form.name.trim()) return
    const asset = { ...form, value: Number(form.value) || 0 }
    try {
      if (editAssetId) {
        await updateAsset(editAssetId, asset)
        showToast('Đã cập nhật tài sản!')
      } else {
        await addAsset(asset)
        showToast('Đã thêm tài sản mới!')
      }
      setShowForm(false)
    } catch (err) { showToast(err.message, 'error') }
  }

  const handleDelete = async (id) => {
    try {
      await deleteAsset(id)
      setSelected(null)
      showToast('Đã xóa tài sản.', 'error')
    } catch (err) { showToast(err.message, 'error') }
  }

  // ── History handlers ────────────────────────────────────────
  const openAddHistory = (assetId = '') => {
    setEditHistoryRec(null)
    setHistoryAssetId(assetId || assets[0]?.id || '')
    setHForm({ ...EMPTY_HISTORY_FORM, date: new Date().toISOString().slice(0, 10) })
    setShowHistoryForm(true)
    setTab(1)
    setSelected(null)
  }

  const openEditHistory = (rec) => {
    setEditHistoryRec(rec)
    setHistoryAssetId(rec.assetId)
    setHForm({ type: rec.type, date: rec.date, tech: rec.tech, desc: rec.desc, cost: String(rec.cost), result: rec.result })
    setShowHistoryForm(true)
  }

  const handleSaveHistory = async () => {
    if (!hForm.desc.trim() || !historyAssetId) return
    const record = { ...hForm, cost: Number(hForm.cost) || 0 }
    try {
      if (editHistoryRec) {
        await updateHistory(editHistoryRec.id, historyAssetId, record)
        showToast('Đã cập nhật bản ghi bảo trì!')
      } else {
        await addHistory(historyAssetId, { ...record, id: nextHistoryId() })
        showToast('Đã ghi nhận lịch sử bảo trì!')
      }
      setShowHistoryForm(false)
    } catch (err) { showToast(err.message, 'error') }
  }

  const handleDeleteHistory = async (id, assetId) => {
    try {
      await deleteHistory(id, assetId)
      showToast('Đã xóa bản ghi bảo trì.', 'error')
    } catch (err) { showToast(err.message, 'error') }
  }

  // ── Loading / Error ─────────────────────────────────────────
  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 40 }}>⏳</div>
      <div style={{ fontWeight: 600, color: '#475569' }}>Đang kết nối server...</div>
    </div>
  )

  if (error) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f1f5f9', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontSize: 40 }}>🔌</div>
      <div style={{ fontWeight: 700, color: '#dc2626', fontSize: 16 }}>Không kết nối được server</div>
      <div style={{ color: '#64748b', fontSize: 13 }}>{error}</div>
      <div style={{ background: '#fff', borderRadius: 12, padding: '16px 24px', fontSize: 13, color: '#475569', marginTop: 8, lineHeight: 1.8 }}>
        Hãy chắc chắn server đang chạy:<br />
        <code style={{ background: '#f1f5f9', padding: '2px 8px', borderRadius: 4 }}>cd server && npm install && npm run dev</code>
      </div>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', fontFamily: "'DM Sans','Segoe UI',sans-serif" }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64, boxShadow: '0 2px 12px #0002' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 26 }}>🏢</span>
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 17, letterSpacing: '-0.3px' }}>Quản Lý Tài Sản</div>
            <div style={{ color: '#93c5fd', fontSize: 11 }}>Công ty TNHH Ví Dụ</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => { exportAssetsCSV(assets); showToast('Đã xuất file CSV!') }}
            style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: 10, padding: '8px 16px', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
            📥 Xuất Excel
          </button>
          <button onClick={openAdd}
            style={{ background: '#fff', color: '#2563eb', border: 'none', borderRadius: 10, padding: '8px 18px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
            ＋ Thêm tài sản
          </button>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px' }}>
        {/* Stats */}
        <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
          <StatCard label="Tổng tài sản"  value={stats.total}        icon="📦" accent="#2563eb" />
          <StatCard label="Đang sử dụng"  value={stats.inUse}         icon="✅" accent="#10b981" />
          <StatCard label="Cần xử lý"     value={stats.issues}        icon="⚠️" accent="#f59e0b" />
          <StatCard label="Tổng giá trị"  value={fmtVND(stats.value)} icon="💰" accent="#8b5cf6" />
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20, background: '#e2e8f0', borderRadius: 12, padding: 4, width: 'fit-content' }}>
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setTab(i)} style={{
              padding: '8px 20px', borderRadius: 9, border: 'none',
              background: tab === i ? '#fff' : 'transparent',
              color: tab === i ? '#1e293b' : '#64748b',
              fontWeight: tab === i ? 700 : 500, fontSize: 13, cursor: 'pointer',
              boxShadow: tab === i ? '0 1px 4px #0002' : 'none', transition: 'all 0.15s',
            }}>{t}</button>
          ))}
        </div>

        {tab === 0 && (
          <AssetTable
            assets={filteredAssets}
            allCount={assets.length}
            categories={catNames}
            selected={selected}
            onSelect={setSelected}
            onEdit={openEdit}
            onDelete={handleDelete}
            onAddHistory={openAddHistory}
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
          />
        )}

        {tab === 1 && (
          <HistoryTable
            records={allHistoryRecords}
            filter={historyFilter}
            setFilter={setHistoryFilter}
            onAdd={() => openAddHistory()}
            onEdit={openEditHistory}
            onDelete={handleDeleteHistory}
          />
        )}

        {tab === 2 && (
          <CategoryManager
            categories={categories}
            onAdd={addCategory}
            onUpdate={updateCategory}
            onDelete={deleteCategory}
          />
        )}
      </div>

      {selected && tab === 0 && (
        <DetailPanel
          asset={selected}
          history={history}
          onClose={() => setSelected(null)}
          onEdit={openEdit}
          onDelete={handleDelete}
          onAddHistory={openAddHistory}
        />
      )}

      {showForm && (
        <AssetFormModal
          form={form}
          setForm={setForm}
          editAsset={editAssetId}
          categories={categories}
          onSave={handleSaveAsset}
          onClose={() => setShowForm(false)}
        />
      )}

      {showHistoryForm && (
        <HistoryFormModal
          assets={assets}
          historyAssetId={historyAssetId}
          setHistoryAssetId={setHistoryAssetId}
          hForm={hForm}
          setHForm={setHForm}
          editRecord={editHistoryRec}
          onSave={handleSaveHistory}
          onClose={() => setShowHistoryForm(false)}
        />
      )}

      <Toast toast={toast} />
    </div>
  )
}
