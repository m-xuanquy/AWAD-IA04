# Authentication Frontend

Giao diện người dùng cho hệ thống xác thực sử dụng React, TypeScript và Vite.

## Công nghệ sử dụng

- React 19
- TypeScript
- Vite
- TailwindCSS
- React Router DOM
- TanStack Query (React Query)
- React Hook Form + Zod
- Axios

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Tạo file `.env` từ [.env.example](.env.example):
```bash
cp .env.example .env
```

3. Cấu hình biến môi trường trong file `.env`:
```env
VITE_BACKEND_URL=http://localhost:3000
```

## Chạy ứng dụng

### Development mode
```bash
npm run dev
```

### Build production
```bash
npm run build
npm run preview
```

## Truy cập

- Frontend URL: `http://localhost:5173`

## Các trang chính

- `/` - Trang chủ
- `/login` - Đăng nhập
- `/signup` - Đăng ký tài khoản
- `/dashboard` - Dashboard (yêu cầu đăng nhập)
