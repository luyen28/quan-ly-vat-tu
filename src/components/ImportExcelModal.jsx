import { useState, useRef } from 'react'
import { importExcel, downloadExcelTemplate } from '../utils/format'
import { STATUS_CONFIG } from '../data/assets'

function StatusBadgeSmall({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG['Kho']
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 8px', borderRadius: 12, background: cfg.bg, color: cfg.text, fontSize: 11, fontWeight: 600 }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.dot }} />
      {status}
    </span>
  )
}

const fmtVND = (n) => new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }).format(n) + ' ₫'

export function ImportExcelModal({ onImport, onClose }) {
  const [preview, setPreview]   = useState(null)   // parsed rows
  const [error,   setError]     = useState(null)
  const [loading, setLoading]   = useState(false)
  const [importing, setImporting] = useState(false)
  const inputRef = useRef()

  const handleFile = async (file) => {
    if (!file) return
    setLoading(true)
    setError(null)
    setPreview(null)
    try {
      const assets = await importExcel(file)
      setPreview(assets)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleConfirm = async () => {
    if (!preview?.length) return
    setImporting(true)
    try {
      await onImport(preview)
      onClose()
    } catch (err) {
      setError(err.message)
      setImporting(false)
    }
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#0007', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div style={{ background: '#fff', borderRadius: 20, width: '100%', maxWidth: 860, maxHeight: '90vh', display: 'flex', flexDirection: 'column', boxShadow: '0 24px 64px #0004' }}>

        {/* Header */}
        <div style={{ padding: '24px 28px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>📊 Nhập từ Excel</div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>Hỗ trợ định dạng .xlsx, .xls</div>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button
              onClick={() => downloadExcelTemplate()}
              style={{ background: '#f0fdf4', color: '#16a34a', border: '1.5px solid #bbf7d0', borderRadius: 9, padding: '7px 14px', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}
            >
              📥 Tải file mẫu
            </button>
            <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, width: 32, height: 32, cursor: 'pointer', fontSize: 16 }}>✕</button>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '20px 28px', overflowY: 'auto', flex: 1 }}>

          {/* Drop zone */}
          {!preview && (
            <div
              onDrop={handleDrop}
              onDragOver={e => e.preventDefault()}
              onClick={() => inputRef.current?.click()}
              style={{
                border: '2px dashed #cbd5e1', borderRadius: 14,
                padding: '48px 24px', textAlign: 'center', cursor: 'pointer',
                background: '#f8fafc', transition: 'all 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#2563eb'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#cbd5e1'}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>📂</div>
              <div style={{ fontWeight: 600, fontSize: 15, color: '#1e293b', marginBottom: 6 }}>
                {loading ? 'Đang đọc file...' : 'Kéo thả file Excel vào đây'}
              </div>
              <div style={{ fontSize: 13, color: '#94a3b8' }}>hoặc click để chọn file (.xlsx, .xls)</div>
              <input
                ref={inputRef}
                type="file"
                accept=".xlsx,.xls"
                style={{ display: 'none' }}
                onChange={e => handleFile(e.target.files[0])}
              />
            </div>
          )}

          {/* Error */}
          {error && (
            <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 10, padding: '12px 16px', color: '#dc2626', fontSize: 13, marginTop: 16, whiteSpace: 'pre-line' }}>
              ⚠️ {error}
              <button onClick={() => { setError(null); setPreview(null) }} style={{ marginLeft: 12, background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>Thử lại</button>
            </div>
          )}

          {/* Preview table */}
          {preview && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: '#1e293b' }}>
                  ✅ Đọc được <span style={{ color: '#2563eb' }}>{preview.length}</span> tài sản — kiểm tra trước khi nhập
                </div>
                <button onClick={() => { setPreview(null); setError(null) }} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, padding: '5px 12px', fontSize: 12, color: '#64748b', cursor: 'pointer', fontWeight: 600 }}>
                  Chọn file khác
                </button>
              </div>
              <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ background: '#f8fafc' }}>
                        {['Mã TS', 'Tên tài sản', 'Danh mục', 'Trạng thái', 'Người dùng', 'Vị trí', 'Giá trị', 'Ngày mua'].map(h => (
                          <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', whiteSpace: 'nowrap', borderBottom: '1px solid #e2e8f0' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {preview.map((a, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', background: i % 2 === 0 ? '#fff' : '#fafbfc' }}>
                          <td style={{ padding: '9px 12px', fontWeight: 700, color: '#2563eb' }}>{a.id}</td>
                          <td style={{ padding: '9px 12px', fontWeight: 600 }}>{a.name}</td>
                          <td style={{ padding: '9px 12px', color: '#475569' }}>{a.category}</td>
                          <td style={{ padding: '9px 12px' }}><StatusBadgeSmall status={a.status} /></td>
                          <td style={{ padding: '9px 12px', color: '#475569' }}>{a.assignedTo || '—'}</td>
                          <td style={{ padding: '9px 12px', color: '#475569' }}>{a.location || '—'}</td>
                          <td style={{ padding: '9px 12px', fontWeight: 600, whiteSpace: 'nowrap' }}>{a.value > 0 ? fmtVND(a.value) : '—'}</td>
                          <td style={{ padding: '9px 12px', color: '#475569' }}>{a.purchased || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '16px 28px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
          <button onClick={onClose} style={{ background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: 10, padding: '10px 20px', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
            Hủy
          </button>
          <button
            onClick={handleConfirm}
            disabled={!preview || importing}
            style={{
              background: preview && !importing ? '#2563eb' : '#cbd5e1',
              color: '#fff', border: 'none', borderRadius: 10,
              padding: '10px 24px', fontWeight: 700, fontSize: 14,
              cursor: preview && !importing ? 'pointer' : 'not-allowed',
            }}
          >
            {importing ? '⏳ Đang nhập...' : `✅ Nhập ${preview?.length ?? 0} tài sản`}
          </button>
        </div>
      </div>
    </div>
  )
}
