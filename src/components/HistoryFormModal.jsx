export function HistoryFormModal({ assets, historyAssetId, setHistoryAssetId, hForm, setHForm, editRecord, onSave, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: '#0006', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 480, maxWidth: '95vw', boxShadow: '0 20px 60px #0004' }}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 24 }}>
          {editRecord ? '✏️ Sửa bản ghi bảo trì' : '🔧 Ghi nhận bảo trì / sửa chữa'}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Tài sản *</label>
            <select value={historyAssetId} onChange={e => setHistoryAssetId(e.target.value)}
              style={{ border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }}>
              {assets.map(a => <option key={a.id} value={a.id}>{a.id} – {a.name}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Loại</label>
            <select value={hForm.type} onChange={e => setHForm(f => ({ ...f, type: e.target.value }))}
              style={{ border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }}>
              {['Bảo trì', 'Sửa chữa', 'Hỏng'].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Ngày</label>
            <input type="date" value={hForm.date} onChange={e => setHForm(f => ({ ...f, date: e.target.value }))}
              style={{ border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Kỹ thuật viên</label>
            <input value={hForm.tech} onChange={e => setHForm(f => ({ ...f, tech: e.target.value }))}
              style={{ border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Chi phí (VNĐ)</label>
            <input type="number" value={hForm.cost} onChange={e => setHForm(f => ({ ...f, cost: e.target.value }))}
              style={{ border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Kết quả</label>
            <select value={hForm.result} onChange={e => setHForm(f => ({ ...f, result: e.target.value }))}
              style={{ border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }}>
              {['Đang xử lý', 'Hoàn thành', 'Thanh lý'].map(r => <option key={r}>{r}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, gridColumn: 'span 2' }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Mô tả công việc *</label>
            <textarea value={hForm.desc} onChange={e => setHForm(f => ({ ...f, desc: e.target.value }))} rows={3}
              style={{ border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none', resize: 'vertical' }} />
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <button onClick={onSave} style={{ flex: 1, background: '#16a34a', color: '#fff', border: 'none', borderRadius: 10, padding: 12, fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
            {editRecord ? 'Lưu thay đổi' : 'Lưu bản ghi'}
          </button>
          <button onClick={onClose} style={{ flex: 1, background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: 10, padding: 12, fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
            Hủy
          </button>
        </div>
      </div>
    </div>
  )
}
