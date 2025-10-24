# Bacarap Coffee - Hệ thống quản lý cửa hàng cà phê

## Mô tả

Bacarap Coffee là một hệ thống quản lý cửa hàng cà phê hiện đại với giao diện thân thiện và tính năng đầy đủ. Hệ thống hỗ trợ nhiều vai trò khác nhau và cung cấp trải nghiệm tối ưu cho cả nhân viên và khách hàng.

## Tính năng chính

### 🎯 Vai trò người dùng
- **Admin**: Tổng quan quản trị, báo cáo, quản lý nhân viên
- **Thu ngân**: Xử lý đơn hàng, thanh toán
- **Phục vụ**: Quản lý bàn, nhận đơn, phục vụ khách hàng  
- **Bếp**: Xem đơn hàng, cập nhật trạng thái món ăn
- **Khách hàng**: Xem menu, đặt món, thanh toán

### 🏪 Quản lý cửa hàng
- Sơ đồ bàn theo zone (Khu A, B, C)
- Menu với danh mục và biến thể (size, topping)
- Hệ thống đặt hàng theo bàn/mang đi
- Kitchen tickets với cập nhật real-time
- Tách/ghép bàn và hóa đơn
- Báo cáo doanh thu và tồn kho

### 🎨 Giao diện
- Theme màu cam-đen hiện đại
- Responsive design
- Real-time updates (polling 5s)
- Trải nghiệm người dùng mượt mà

## Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js 18+
- npm hoặc yarn

### Cài đặt
```bash
# Clone repository
git clone [repository-url]
cd bacarap-coffee-frontend

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build cho production
npm run build
```

### Truy cập ứng dụng
- Development: http://localhost:3000
- Tài khoản demo có sẵn trong trang đăng nhập

## Tài khoản demo

| Vai trò | Username | Password | Mô tả |
|---------|----------|----------|-------|
| Admin | admin | admin123 | Quản trị viên |
| Thu ngân | cashier | cashier123 | Nhân viên thu ngân |
| Phục vụ | waiter | waiter123 | Nhân viên phục vụ |
| Bếp | kitchen | kitchen123 | Bếp trưởng |
| Khách hàng | customer | customer123 | Khách hàng |

## Cấu trúc dự án

```
src/
├── components/          # Shared components
├── pages/              # Page components cho mỗi role
├── contexts/           # React contexts (Auth, etc.)
├── types/              # TypeScript type definitions
├── utils/              # Utility functions và mock data
└── hooks/              # Custom React hooks
```

## Công nghệ sử dụng

- **Frontend**: React 18 + TypeScript
- **Build tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context

## Tính năng nổi bật

### Dashboard theo vai trò
- Mỗi role có giao diện và chức năng riêng biệt
- Phân quyền truy cập phù hợp

### Giao diện khách hàng
- Layout 4 sản phẩm/dòng, 2 dòng mỗi sản phẩm
- Tìm kiếm và lọc menu
- Tùy chỉnh món ăn với modifiers
- Giỏ hàng và thanh toán

### Kitchen Dashboard  
- Real-time updates mỗi 5 giây
- Kanban board cho trạng thái đơn hàng
- Ưu tiên đơn hàng theo thời gian

### Quản lý bàn
- Sơ đồ bàn trực quan
- Trạng thái real-time
- Chuyển/ghép bàn dễ dàng

## Phát triển tiếp

- [ ] Tích hợp API backend thật
- [ ] WebSocket cho real-time updates
- [ ] Push notifications
- [ ] In hóa đơn
- [ ] Báo cáo chi tiết hơn
- [ ] Mobile app

## Liên hệ

Dự án được phát triển bởi team Bacarap Coffee.
Email: support@bacarap.coffee