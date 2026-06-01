import { STATUS_CONFIG } from '../data/assets'

export function AssetFormModal({ form, setForm, editAsset, categories, onSave, onClose }) {
  const catOptions = categories?.length ? categories.map(c => c.name) : ['Máy tính', 'Văn phòng', 'Xe cộ', 'Thiết bị', 'Phần mềm']
  const fields = [
    { label: 'Mã tài sản',    key: 'id',         disabled: !!editAsset },
    { label: 'Tên tài sản *', key: 'name'        },
    { label: 'Số serial',     key: 'serial'      },
    { label: 'Người sử dụng', key: 'assignedTo'  },
    { label: 'Vị trí',        key: 'location'    },
    { label: 'Giá trị (VNĐ)', key: 'value',      type: 'number' },
    { label: 'Ngày mua',      key: 'purchased',  type: 'date'   },
  ]

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#0006', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#fff', borderRadius: 20, padding: 32, width: 500, maxWidth: '95vw', boxShadow: '0 20px 60px #0004', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 24 }}>
          {editAsset ? 'Chỉnh sửa tài sản' : 'Thêm tài sản mới'}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {fields.map(({ label, key, type = 'text', disabled }) => (
            <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>{label}</label>
              <input
                type={type}
                value={form[key]}
                disabled={disabled}
                onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                style={{
                  border: '1.5px solid #e2e8f0', borderRadius: 8,
                  padding: '9px 12px', fontSize: 13, outline: 'none',
                  background: disabled ? '#f8fafc' : '#fff',
                }}
              />
            </div>
          ))}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Danh mục</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              style={{ border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }}
            >
              {catOptions.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#475569' }}>Trạng thái</label>
            <select
              value={form.status}
              onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
              style={{ border: '1.5px solid #e2e8f0', borderRadius: 8, padding: '9px 12px', fontSize: 13, outline: 'none' }}
            >
              {Object.keys(STATUS_CONFIG).map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
          <button onClick={onSave} style={{ flex: 1, background: '#2563eb', color: '#fff', border: 'none', borderRadius: 10, padding: 12, fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
            {editAsset ? 'Lưu thay đổi' : 'Thêm tài sản'}
          </button>
          <button onClick={onClose} style={{ flex: 1, background: '#f1f5f9', color: '#475569', border: 'none', borderRadius: 10, padding: 12, fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>
            Hủy
          </button>
        </div>
      </div>
    </div>
  )
}
