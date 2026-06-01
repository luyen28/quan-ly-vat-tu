import { useState } from 'react'

const ICON_OPTIONS = ['💻', '🖥️', '🖨️', '📱', '📷', '🎧', '🚗', '🚌', '🏍️', '🪑', '🛋️', '🗄️', '📦', '🔧', '💿', '📡', '⚡', '🏢', '🔑', '📋']

function IconPicker({ value, onChange }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ position: 'relative' }}>
      <button type="button" onClick={() => setOpen(o => !o)}
        style={{ fontSize: 24, background: '#f8fafc', border: '1.5px solid #e2e8f0', borderRadius: 8, width: 44, height: 44, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {value}
      </button>
      {open && (
        <div style={{ position: 'absolute', top: 50, left: 0, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 12, padding: 10, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4, zIndex: 50, boxShadow: '0 8px 24px #0002', width: 180 }}>
          {ICON_OPTIONS.map(ic => (
            <button key={ic} type="button" onClick={() => { onChange(ic); setOpen(false) }}
              style={{ fontSize: 20, background: value === ic ? '#eff6ff' : 'transparent', border: value === ic ? '2px solid #2563eb' : '2px solid transparent', borderRadius: 8, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {ic}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function CategoryManager({ categories, onAdd, onUpdate, onDelete }) {
  const [editId,   setEditId]   = useState(null)
  const [editName, setEditName] = useState('')
  const [editIcon, setEditIcon] = useState('📦')
  const [newName,  setNewName]  = useState('')
  const [newIcon,  setNewIcon]  = useState('📦')
  const [saving,   setSaving]   = useState(false)
  const [error,    setError]    = useState(null)

  const startEdit = (cat) => {
    setEditId(cat.id)
    setEditName(cat.name)
    setEditIcon(cat.icon)
    setError(null)
  }

  const cancelEdit = () => { setEditId(null); setError(null) }

  const handleUpdate = async () => {
    if (!editName.trim()) return
    setSaving(true)
    try {
      await onUpdate(editId, { name: editName.trim(), icon: editIcon })
      setEditId(null)
    } catch (e) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleAdd = async () => {
    if (!newName.trim()) return
    setSaving(true)
    try {
      await onAdd({ name: newName.trim(), icon: newIcon })
      setNewName('')
      setNewIcon('📦')
      setError(null)
    } catch (e) { setError(e.message) }
    finally { setSaving(false) }
  }

  const handleDelete = async (cat) => {
    if (!window.confirm(`Xóa loại "${cat.name}"?\nTài sản đang dùng loại này sẽ không bị xóa.`)) return
    try {
      await onDelete(cat.id)
    } catch (e) { setError(e.message) }
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 4px #0001', overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', fontWeight: 700, fontSize: 14, color: '#475569', display: 'flex', justifyContent: 'space-between' }}>
          <span>Danh sách loại tài sản ({categories.length})</span>
        </div>

        {categories.length === 0 && (
          <div style={{ padding: '32px', textAlign: 'center', color: '#94a3b8', fontSize: 14 }}>Chưa có loại tài sản nào</div>
        )}

        {categories.map((cat, i) => (
          <div key={cat.id} style={{ padding: '14px 20px', borderBottom: '1px solid #f8fafc', display: 'flex', alignItems: 'center', gap: 14, background: editId === cat.id ? '#f8faff' : i % 2 === 0 ? '#fff' : '#fafbfc' }}>
            {editId === cat.id ? (
              <>
                <IconPicker value={editIcon} onChange={setEditIcon} />
                <input
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') handleUpdate(); if (e.key === 'Escape') cancelEdit() }}
                  autoFocus
                  style={{ flex: 1, border: '1.5px solid #2563eb', borderRadius: 8, padding: '7px 12px', fontSize: 14, outline: 'none', fontFamily: 'inherit' }}
                />
                <button onClick={handleUpdate} disabled={saving}
                  style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 14px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
                  {saving ? '...' : 'Lưu'}
                </button>
                <button onClick={cancelEdit}
                  style={{ background: '#f1f5f9', color: '#64748b', border: 'none', borderRadius: 8, padding: '7px 12px', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
                  Hủy
                </button>
              </>
            ) : (
              <>
                <span style={{ fontSize: 24, width: 36, textAlign: 'center' }}>{cat.icon}</span>
                <span style={{ flex: 1, fontWeight: 600, fontSize: 15, color: '#1e293b' }}>{cat.name}</span>
                <button onClick={() => startEdit(cat)}
                  style={{ background: '#eff6ff', border: 'none', borderRadius: 7, padding: '5px 12px', color: '#2563eb', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>
                  Sửa
                </button>
                <button onClick={() => handleDelete(cat)}
                  style={{ background: '#fee2e2', border: 'none', borderRadius: 7, padding: '5px 10px', color: '#dc2626', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>
                  🗑️
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Add new */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 4px #0001', padding: '20px 20px' }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: '#475569', marginBottom: 14 }}>➕ Thêm loại mới</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <IconPicker value={newIcon} onChange={setNewIcon} />
          <input
            value={newName}
            onChange={e => setNewName(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleAdd() }}
            placeholder="Tên loại tài sản..."
            style={{ flex: 1, border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 14, outline: 'none', fontFamily: 'inherit' }}
          />
          <button onClick={handleAdd} disabled={saving || !newName.trim()}
            style={{ background: newName.trim() ? '#2563eb' : '#cbd5e1', color: '#fff', border: 'none', borderRadius: 10, padding: '9px 20px', fontWeight: 700, fontSize: 13, cursor: newName.trim() ? 'pointer' : 'not-allowed', whiteSpace: 'nowrap' }}>
            {saving ? '...' : 'Thêm'}
          </button>
        </div>
        {error && (
          <div style={{ marginTop: 10, color: '#dc2626', fontSize: 13 }}>⚠️ {error}</div>
        )}
      </div>
    </div>
  )
}
