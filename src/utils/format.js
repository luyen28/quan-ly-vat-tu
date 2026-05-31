export const fmtVND = (n) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(n)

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
