# 🏢 Quản Lý Tài Sản Công Ty

App quản lý tài sản công ty xây dựng bằng **React + Vite**.

## Cài đặt & chạy

```bash
# Cài dependencies
npm install

# Chạy dev server
npm run dev

# Build production
npm run build
```

Sau khi chạy `npm run dev`, mở trình duyệt tại `http://localhost:5173`

## Cấu trúc project

```
src/
├── App.jsx                  # Component gốc, quản lý state toàn cục
├── main.jsx                 # Entry point React
├── index.css                # Global styles
├── components/
│   ├── AssetFormModal.jsx   # Modal thêm / sửa tài sản
│   ├── AssetTable.jsx       # Bảng danh sách tài sản + bộ lọc
│   ├── DetailPanel.jsx      # Panel chi tiết (slide từ phải)
│   ├── HistoryFormModal.jsx # Modal ghi nhận bảo trì
│   ├── HistoryTable.jsx     # Bảng lịch sử bảo trì
│   ├── StatCard.jsx         # Thẻ thống kê
│   ├── StatusBadge.jsx      # Badge trạng thái tài sản
│   └── Toast.jsx            # Thông báo nổi
├── data/
│   └── assets.js            # Dữ liệu mẫu & hằng số cấu hình
├── hooks/
│   ├── useAssets.js         # Custom hook quản lý state tài sản
│   └── useToast.js          # Custom hook toast notification
└── utils/
    └── format.js            # Tiện ích: format VND, xuất CSV
```

## Tính năng

- ✅ Danh sách tài sản với lọc theo danh mục & tìm kiếm
- ✅ Thêm / sửa / xóa tài sản
- ✅ Panel chi tiết tài sản
- ✅ Lịch sử bảo trì & sửa chữa
- ✅ Xuất danh sách ra file Excel (CSV)
- ✅ Thống kê tổng quan
