# Authentication Backend

Backend API cho hệ thống xác thực người dùng sử dụng NestJS, MongoDB và JWT.

## Công nghệ sử dụng

- NestJS
- MongoDB với Mongoose
- JWT (Access Token & Refresh Token)
- bcryptjs
- Passport

## Cài đặt

1. Cài đặt dependencies:
```bash
npm install
```

2. Tạo file `.env` từ [.env.example](.env.example):
```bash
cp .env.example .env
```

3. Cấu hình các biến môi trường trong file `.env`:
```env
PORT=3000
DATABASE_URI=mongodb://localhost:27017/user-registration
FRONTEND_URL=http://localhost:5173
JWT_ACCESS_SECRET=your-access-secret-key-change-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key-change-in-production
```

## Chạy ứng dụng

### Development mode
```bash
npm run start:dev
```

### Production mode
```bash
npm run build
npm run start:prod
```

## Truy cập

- API Base URL: `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/login` - Đăng nhập
- `POST /auth/logout` - Đăng xuất (yêu cầu access token)
- `POST /auth/refresh` - Làm mới access token (yêu cầu refresh token)

### User
- `POST /user/register` - Đăng ký tài khoản mới
- `GET /user/profile` - Lấy thông tin profile (yêu cầu access token)

## Yêu cầu

- Node.js >= 20.0.0
- npm >= 10.0.0
- MongoDB đang chạy (local hoặc cloud)