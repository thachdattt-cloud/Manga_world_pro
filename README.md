# MangaWorld - Hướng dẫn cài đặt

## Yêu cầu
- Node.js 18+
- MongoDB (local hoặc MongoDB Atlas)

## Cài đặt Backend

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend/`:
```
PORT=3005
MONGODB_URI=mongodb://localhost:27017/manga_world
JWT_SECRET=mangaworld_secret_2024
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

Chạy backend:
```bash
npm run dev   # development (nodemon)
npm start     # production
```

## Chạy Frontend

Dùng bất kỳ static file server nào. Ví dụ:

```bash
# Dùng npx serve (khuyến nghị)
cd frontend
npx serve .

# Hoặc dùng VS Code Live Server extension
# Hoặc Python
python3 -m http.server 8080
```

**Quan trọng:** Phải serve frontend qua HTTP server, KHÔNG mở file trực tiếp bằng trình duyệt (file://) vì sẽ bị CORS lỗi.

## Cấu trúc URL sau khi chạy
- Frontend: http://localhost:3000 (hoặc port của serve)
- Backend API: http://localhost:3005/api
