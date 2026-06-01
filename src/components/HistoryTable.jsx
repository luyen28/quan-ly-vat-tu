import { RESULT_COLORS } from '../data/assets'
import { fmtVND } from '../utils/format'

const FILTERS = ['Tất cả', 'Bảo trì', 'Sửa chữa', 'Hỏng', 'Hoàn thành', 'Đang xử lý', 'Thanh lý']

export function HistoryTable({ records, filter, setFilter, onAdd, onEdit, onDelete }) {
  const filtered = filter === 'Tất cả' ? records : records.filter(r => r.type === filter || r.result === filter)
  const totalCost = filtered.reduce((s, r) => s + r.cost, 0)

  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '6px 14px', borderRadius: 20,
              border: filter === f ? 'none' : '1.5px solid #e2e8f0',
              background: filter === f ? '#2563eb' : 'transparent',
              color: filter === f ? '#fff' : '#64748b',
              fontWeight: 600, fontSize: 12, cursor: 'pointer',
            }}>{f}</button>
          ))}
        </div>
        <button onClick={onAdd} style={{ background: '#2563eb', color: '#fff', border: 'none', borderRadius: 10, padding: '9px 18px', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
          ＋ Ghi nhận bảo trì
        </button>
      </div>

      <div style={{ background: '#fff', borderRadius: 16, boxShadow: '0 1px 4px #0001', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                {['Mã phiếu', 'Ngày', 'Tài sản', 'Loại', 'Kỹ thuật viên', 'Mô tả', 'Chi phí', 'Kết quả', ''].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={9} style={{ textAlign: 'center', padding: 40, color: '#94a3b8', fontSize: 14 }}>Chưa có lịch sử bảo trì.</td></tr>
              )}
              {filtered.map((r, i) => (
                <tr key={r.id} style={{ borderBottom: '1px solid #f1f5f9', background: i % 2 === 0 ? '#fff' : '#fafbfc' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 700, color: '#f59e0b', fontSize: 13 }}>{r.id}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: '#475569', whiteSpace: 'nowrap' }}>{r.date}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{r.assetName}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8' }}>{r.assetId}</div>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      background: r.type === 'Hỏng' ? '#fee2e2' : r.type === 'Sửa chữa' ? '#fef3c7' : '#e0e7ff',
                      color: r.type === 'Hỏng' ? '#991b1b' : r.type === 'Sửa chữa' ? '#92400e' : '#3730a3',
                      padding: '2px 9px', borderRadius: 12, fontSize: 12, fontWeight: 600,
                    }}>{r.type}</span>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: '#475569' }}>{r.tech || '—'}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: '#334155', maxWidth: 200 }}>{r.desc}</td>
                  <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', color: r.cost > 0 ? '#dc2626' : '#94a3b8' }}>
                    {r.cost > 0 ? fmtVND(r.cost) : '—'}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      background: (RESULT_COLORS[r.result] || '#475569') + '22',
                      color: RESULT_COLORS[r.result] || '#475569',
                      padding: '2px 10px', borderRadius: 12, fontSize: 12, fontWeight: 700,
                    }}>{r.result}</span>
                  </td>
                  <td style={{ padding: '12px 16px', display: 'flex', gap: 6 }}>
                    <button onClick={() => onEdit(r)} style={{ background: '#eff6ff', border: 'none', borderRadius: 7, padding: '5px 10px', color: '#2563eb', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>Sửa</button>
                    <button onClick={() => { if (window.confirm(`Xóa phiếu ${r.id}?`)) onDelete(r.id, r.assetId) }}
                      style={{ background: '#fee2e2', border: 'none', borderRadius: 7, padding: '5px 10px', color: '#dc2626', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 20px', fontSize: 12, color: '#94a3b8', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between' }}>
          <span>{filtered.length} bản ghi</span>
          <span>Tổng chi phí: <b style={{ color: '#dc2626' }}>{fmtVND(totalCost)}</b></span>
        </div>
      </div>
    </>
  )
}
