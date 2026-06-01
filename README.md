# 🏢 Quản Lý Tài Sản Công Ty

React + Vite (frontend) · Express + SQLite (backend)

---

## Cài đặt & chạy

### 1. Backend (server)

```bash
cd server
npm install
npm run dev        # chạy tại http://localhost:3001
```

### 2. Frontend

```bash
# thư mục gốc
npm install
npm run dev        # chạy tại http://localhost:5173
```

Mở trình duyệt tại `http://localhost:5173`

---

## Cấu trúc project

```
asset-management/
├── server/                      # Backend Express + SQLite
│   ├── index.js                 # Entry point, khởi động server
│   ├── db.js                    # Kết nối SQLite, tạo bảng
│   ├── data.db                  # File database (tự tạo khi chạy)
│   ├── routes/
│   │   ├── assets.js            # CRUD /api/assets
│   │   └── maintenance.js       # CRUD /api/maintenance
│   └── package.json
│
└── src/                         # Frontend React + Vite
    ├── App.jsx                  # Component gốc
    ├── main.jsx / index.css
    ├── components/              # UI components
    ├── hooks/
    │   ├── useAssets.js         # Gọi API, quản lý state
    │   └── useToast.js
    ├── services/
    │   └── api.js               # Tất cả fetch() đến backend
    ├── data/assets.js           # Hằng số (categories, status...)
    └── utils/format.js          # Format VND, xuất CSV
```

---

## API Endpoints

| Method | URL | Mô tả |
|--------|-----|-------|
| GET | /api/assets | Lấy danh sách tài sản |
| POST | /api/assets | Thêm tài sản |
| PUT | /api/assets/:id | Cập nhật tài sản |
| DELETE | /api/assets/:id | Xóa tài sản |
| GET | /api/maintenance | Lấy lịch sử bảo trì |
| GET | /api/maintenance?assetId= | Lọc theo tài sản |
| POST | /api/maintenance | Thêm bản ghi bảo trì |
| PUT | /api/maintenance/:id | Cập nhật bản ghi |
| DELETE | /api/maintenance/:id | Xóa bản ghi |

---

## Deploy production

Đổi `VITE_API_URL` trong `.env` trỏ về server thật:

```
VITE_API_URL=https://your-server.com/api
```

Rồi build frontend:

```bash
npm run build   # output ra thư mục dist/
```
