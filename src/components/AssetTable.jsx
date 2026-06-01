import { StatusBadge } from './StatusBadge'
import { fmtVND } from '../utils/format'

export function AssetTable({ assets, allCount, categories, selected, onSelect, onEdit, onDelete, onAddHistory, filter, setFilter, search, setSearch }) {
  const cats = categories?.length ? categories : ['Tất cả']
  return (
    <>
      {/* Filter bar */}
      <div style={{ background: '#fff', borderRadius: 16, padding: '16px 20px', marginBottom: 20, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', boxShadow: '0 1px 4px #0001' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', flex: 1 }}>
          {cats.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)} style={{
              padding: '6px 14px', borderRadius: 20,
              border: filter === cat ? 'none' : '1.5px solid #e2e8f0',
              background: filter === cat ? '#2563eb' : 'transparent',
              color: filter === cat ? '#fff' : '#64748b',
              fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all 0.15s',
            }}>
              {cat}
            </button>
          ))}
        </div>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍  Tìm tài sản, mã, người dùng..."
          style={{ border: '1.5px solid #e2e8f0', borderRadius: 10, padding: '8px 14px', fontSize: 13, width: 240, outline: 'none', background: '#f8fafc' }}
        />
      </div>

      {/* Table */}
      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 4px #0001', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                {['Mã TS', 'Tên tài sản', 'Danh mục', 'Trạng thái', 'Người sử dụng', 'Vị trí', 'Giá trị', ''].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {assets.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: 'center', padding: 40, color: '#94a3b8', fontSize: 14 }}>Không tìm thấy tài sản nào.</td></tr>
              )}
              {assets.map((a, i) => (
                <tr key={a.id} onClick={() => onSelect(a)} style={{
                  borderBottom: '1px solid #f1f5f9', cursor: 'pointer',
                  background: selected?.id === a.id ? '#eff6ff' : i % 2 === 0 ? '#fff' : '#fafbfc',
                  transition: 'background 0.1s',
                }}>
                  <td style={{ padding: '13px 16px', fontWeight: 700, color: '#2563eb', fontSize: 13, whiteSpace: 'nowrap' }}>{a.id}</td>
                  <td style={{ padding: '13px 16px', fontWeight: 600, fontSize: 14 }}>{a.name}</td>
                  <td style={{ padding: '13px 16px', fontSize: 13, color: '#475569' }}>{a.category}</td>
                  <td style={{ padding: '13px 16px' }}><StatusBadge status={a.status} /></td>
                  <td style={{ padding: '13px 16px', fontSize: 13, color: '#475569' }}>{a.assignedTo || '—'}</td>
                  <td style={{ padding: '13px 16px', fontSize: 13, color: '#475569' }}>{a.location}</td>
                  <td style={{ padding: '13px 16px', fontSize: 13, fontWeight: 600, color: '#1e293b', whiteSpace: 'nowrap' }}>{fmtVND(a.value)}</td>
                  <td style={{ padding: '13px 16px', display: 'flex', gap: 6 }}>
                    <button onClick={e => { e.stopPropagation(); onEdit(a) }} style={{ background: '#eff6ff', border: 'none', borderRadius: 7, padding: '5px 10px', color: '#2563eb', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>Sửa</button>
                    <button onClick={e => { e.stopPropagation(); onAddHistory(a.id) }} style={{ background: '#f0fdf4', border: 'none', borderRadius: 7, padding: '5px 10px', color: '#16a34a', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>🔧</button>
                    <button onClick={e => { e.stopPropagation(); if (window.confirm(`Xóa "${a.name}"?`)) onDelete(a.id) }} style={{ background: '#fee2e2', border: 'none', borderRadius: 7, padding: '5px 10px', color: '#dc2626', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 20px', fontSize: 12, color: '#94a3b8', borderTop: '1px solid #f1f5f9' }}>
          Hiển thị {assets.length} / {allCount} tài sản
        </div>
      </div>
    </>
  )
}
