import { StatusBadge } from './StatusBadge'
import { RESULT_COLORS } from '../data/assets'
import { fmtVND } from '../utils/format'

export function DetailPanel({ asset, history, onClose, onEdit, onDelete, onAddHistory }) {
  const records = history[asset.id] || []

  return (
    <div style={{
      position: 'fixed', right: 0, top: 0, bottom: 0, width: 340,
      background: '#fff', boxShadow: '-4px 0 24px #0003',
      zIndex: 100, padding: 28, overflowY: 'auto',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 16 }}>Chi tiết tài sản</div>
        <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: 16 }}>✕</button>
      </div>

      <div style={{ background: '#eff6ff', borderRadius: 12, padding: '16px 20px', marginBottom: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 18, color: '#1e3a5f', marginBottom: 4 }}>{asset.name}</div>
        <div style={{ color: '#2563eb', fontWeight: 600, fontSize: 13 }}>{asset.id}</div>
      </div>

      {[
        ['📂 Danh mục',      asset.category],
        ['📍 Vị trí',        asset.location],
        ['👤 Người sử dụng', asset.assignedTo || 'Chưa cấp phát'],
        ['🔖 Số serial',     asset.serial],
        ['📅 Ngày mua',      asset.purchased],
        ['💰 Giá trị',       fmtVND(asset.value)],
      ].map(([label, val]) => (
        <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #f1f5f9', fontSize: 13 }}>
          <span style={{ color: '#64748b' }}>{label}</span>
          <span style={{ fontWeight: 600, color: '#1e293b', textAlign: 'right', maxWidth: 180 }}>{val}</span>
        </div>
      ))}

      <div style={{ padding: '10px 0', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: '#64748b', fontSize: 13 }}>📊 Trạng thái</span>
        <StatusBadge status={asset.status} />
      </div>

      {records.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 10, color: '#475569' }}>
            🔧 Lịch sử bảo trì ({records.length})
          </div>
          {[...records].reverse().slice(0, 2).map(r => (
            <div key={r.id} style={{ background: '#f8fafc', borderRadius: 10, padding: '10px 12px', marginBottom: 8, fontSize: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontWeight: 700, color: '#f59e0b' }}>{r.id}</span>
                <span style={{ color: '#94a3b8' }}>{r.date}</span>
              </div>
              <div style={{ color: '#334155' }}>{r.desc}</div>
              <div style={{ marginTop: 4, display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: RESULT_COLORS[r.result] || '#475569', fontWeight: 600 }}>{r.result}</span>
                {r.cost > 0 && <span style={{ color: '#dc2626', fontWeight: 600 }}>{fmtVND(r.cost)}</span>}
              </div>
            </div>
          ))}
          <button onClick={() => { onAddHistory(asset.id) }} style={{ width: '100%', background: '#f1f5f9', border: 'none', borderRadius: 8, padding: 8, fontSize: 12, color: '#2563eb', fontWeight: 600, cursor: 'pointer' }}>
            Xem tất cả →
          </button>
        </div>
      )}

      <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
        <button onClick={() => onEdit(asset)} style={{ flex: 1, background: '#2563eb', color: '#fff', border: 'none', borderRadius: 10, padding: 11, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
          ✏️ Chỉnh sửa
        </button>
        <button onClick={() => onAddHistory(asset.id)} style={{ flex: 1, background: '#f0fdf4', color: '#16a34a', border: 'none', borderRadius: 10, padding: 11, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
          🔧 Bảo trì
        </button>
        <button onClick={() => { if (window.confirm('Xóa tài sản này?')) onDelete(asset.id) }} style={{ background: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: 10, padding: 11, fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
          🗑️
        </button>
      </div>
    </div>
  )
}
