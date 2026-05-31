export const CATEGORIES = ['Tất cả', 'Máy tính', 'Văn phòng', 'Xe cộ', 'Thiết bị', 'Phần mềm']

export const STATUS_CONFIG = {
  'Đang sử dụng': { bg: '#d1fae5', text: '#065f46', dot: '#10b981' },
  'Bảo trì':      { bg: '#fef3c7', text: '#92400e', dot: '#f59e0b' },
  'Hỏng':         { bg: '#fee2e2', text: '#991b1b', dot: '#ef4444' },
  'Kho':          { bg: '#e0e7ff', text: '#3730a3', dot: '#6366f1' },
}

export const RESULT_COLORS = {
  'Hoàn thành':   '#10b981',
  'Đang xử lý':   '#f59e0b',
  'Thanh lý':     '#ef4444',
}

export const INITIAL_ASSETS = [
  { id: 'TS001', name: 'MacBook Pro 14"',      category: 'Máy tính',  status: 'Đang sử dụng', assignedTo: 'Nguyễn Văn An',   location: 'P. Kỹ thuật',   value: 45000000,  purchased: '2023-03-15', serial: 'C02X123ABC'    },
  { id: 'TS002', name: 'Dell Monitor 27"',      category: 'Máy tính',  status: 'Đang sử dụng', assignedTo: 'Trần Thị Bình',   location: 'P. Thiết kế',   value: 8500000,   purchased: '2022-11-20', serial: 'DELLM27001'    },
  { id: 'TS003', name: 'Toyota Camry 2022',     category: 'Xe cộ',     status: 'Đang sử dụng', assignedTo: 'Lê Quang Dũng',   location: 'Bãi đỗ xe',     value: 950000000, purchased: '2022-06-01', serial: '51G-123.45'    },
  { id: 'TS004', name: 'Máy in HP LaserJet',    category: 'Thiết bị',  status: 'Bảo trì',       assignedTo: '—',               location: 'P. Hành chính', value: 12000000,  purchased: '2021-09-10', serial: 'HP2100XA'      },
  { id: 'TS005', name: 'Bàn làm việc gỗ sồi',  category: 'Văn phòng', status: 'Đang sử dụng', assignedTo: 'Phạm Minh Châu',  location: 'P. Kinh doanh', value: 5500000,   purchased: '2020-01-05', serial: 'DESK-OAK-05'  },
  { id: 'TS006', name: 'Adobe Creative Suite',  category: 'Phần mềm',  status: 'Đang sử dụng', assignedTo: 'Hoàng Thị Duyên', location: 'Hệ thống',      value: 15000000,  purchased: '2023-07-01', serial: 'ADOBE-CS-077' },
  { id: 'TS007', name: 'iPhone 15 Pro',         category: 'Thiết bị',  status: 'Kho',           assignedTo: '—',               location: 'Kho thiết bị',  value: 28000000,  purchased: '2023-10-15', serial: 'IPHONE15P-09' },
  { id: 'TS008', name: 'Ghế xoay ergonomic',    category: 'Văn phòng', status: 'Hỏng',          assignedTo: '—',               location: 'Kho hỏng',      value: 7200000,   purchased: '2019-05-20', serial: 'CHAIR-ERG-12' },
]

export const INITIAL_HISTORY = {
  TS004: [
    { id: 'BT001', date: '2024-05-10', type: 'Bảo trì',   tech: 'Nguyễn Kỹ Thuật', desc: 'Vệ sinh đầu in, thay mực',             cost: 350000, result: 'Đang xử lý' },
    { id: 'BT002', date: '2023-11-02', type: 'Sửa chữa',  tech: 'Lê Văn Sửa',      desc: 'Kẹt giấy, thay trục kéo giấy',         cost: 800000, result: 'Hoàn thành'  },
  ],
  TS001: [
    { id: 'BT003', date: '2024-01-15', type: 'Bảo trì',   tech: 'Apple Store',      desc: 'Vệ sinh quạt tản nhiệt, cập nhật firmware', cost: 500000, result: 'Hoàn thành' },
  ],
  TS008: [
    { id: 'BT004', date: '2024-04-20', type: 'Hỏng',      tech: '—',                desc: 'Gãy chân ghế, không thể sửa',           cost: 0,      result: 'Thanh lý'    },
  ],
}
