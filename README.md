# Authentication System với JWT

Hệ thống xác thực đầy đủ với JWT (Access Token & Refresh Token), sử dụng NestJS backend và React frontend.

## Cấu trúc project

```
├── backend/     # NestJS API server
└── frontend/    # React client application
```

## Setup nhanh

### 1. Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Chỉnh sửa file .env với cấu hình của bạn
npm run start:dev
```

Backend sẽ chạy tại: `http://localhost:3000`

### 2. Setup Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Đảm bảo VITE_BACKEND_URL trỏ đúng backend URL
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:5173`

## Yêu cầu hệ thống

- Node.js >= 20.0.0
- npm >= 10.0.0
- MongoDB (local hoặc cloud)

## Chi tiết

- Xem [backend/README.md](backend/README.md) cho hướng dẫn backend
- Xem [frontend/README.md](frontend/README.md) cho hướng dẫn frontend
