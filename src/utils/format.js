export const fmtVND = (n) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(n)

// ── JSON backup / restore ──────────────────────────────────────
export const exportJSON = (assets, history) => {
  const data = { version: 1, exportedAt: new Date().toISOString(), assets, history }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  const date = new Date().toISOString().slice(0, 10)
  a.href = url
  a.download = `tai_san_${date}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export const importJSON = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result)
        if (!Array.isArray(data.assets) || typeof data.history !== 'object')
          return reject(new Error('File không đúng định dạng'))
        resolve({ assets: data.assets, history: data.history })
      } catch {
        reject(new Error('Không đọc được file JSON'))
      }
    }
    reader.readAsText(file)
  })

// ── CSV export ─────────────────────────────────────────────────
export const exportAssetsCSV = (assets) => {
  const header = ['Mã TS', 'Tên tài sản', 'Danh mục', 'Trạng thái', 'Người sử dụng', 'Vị trí', 'Giá trị', 'Ngày mua', 'Số serial']
  const rows = assets.map(a => [a.id, a.name, a.category, a.status, a.assignedTo, a.location, a.value, a.purchased, a.serial])
  const csv = [header, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n')
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'danh_sach_tai_san.csv'
  a.click()
  URL.revokeObjectURL(url)
}
