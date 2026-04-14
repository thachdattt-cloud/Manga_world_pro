# 🎌 MangaWorld API

REST API backend cho web đọc manga, xây dựng bằng Node.js + Express + MongoDB.

## 🛠️ Công nghệ sử dụng

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT (JSON Web Token)
- **Password hashing:** bcryptjs
- **Dev tool:** Nodemon

## 📁 Cấu trúc thư mục

```
src/
├── config/
│   └── db.js                 ← Kết nối MongoDB
├── models/
│   ├── User.js               ← Model người dùng
│   ├── Manga.js              ← Model manga
│   ├── Chapter.js            ← Model chapter
│   └── Comment.js            ← Model bình luận
├── controllers/
│   ├── authController.js     ← Đăng ký, đăng nhập
│   ├── mangaController.js    ← CRUD manga
│   ├── chapterController.js  ← CRUD chapter
│   ├── commentController.js  ← CRUD bình luận
│   └── userController.js     ← Quản lý người dùng
├── middlewares/
│   ├── auth.js               ← Xác thực JWT + phân quyền
│   └── errorHandler.js       ← Xử lý lỗi tập trung
├── routes/
│   └── index.js              ← Tổng hợp tất cả routes
└── index.js                  ← Entry point
```

## ⚙️ Cài đặt & Chạy

### 1. Clone project
```bash
git clone https://github.com/thachdattt-cloud/node_js.git
cd node_js
```

### 2. Cài dependencies
```bash
npm install
```

### 3. Tạo file .env
```bash
cp .env.example .env
```
Chỉnh sửa `.env`:
```env
PORT=3005
MONGODB_URI=mongodb://127.0.0.1/mangaworld
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

### 4. Chạy server
```bash
# Development
npm run dev

# Production
npm start
```

Server chạy tại: `http://localhost:3005`

---

## 📡 API Endpoints

### 🔐 Auth
| Method | Endpoint | Mô tả | Auth |
|--------|----------|-------|------|
| POST | `/api/auth/register` | Đăng ký tài khoản | ❌ |
| POST | `/api/auth/login` | Đăng nhập | ❌ |
| GET | `/api/auth/me` | Lấy thông tin bản thân | ✅ |

### 📚 Manga
| Method | Endpoint | Mô tả | Auth |
|--------|----------|-------|------|
| GET | `/api/mangas` | Danh sách manga (có phân trang, lọc, tìm kiếm) | ❌ |
| GET | `/api/mangas/top` | Top manga nhiều lượt xem | ❌ |
| GET | `/api/mangas/:slug` | Chi tiết manga | ❌ |
| POST | `/api/mangas` | Tạo manga mới | 👑 Admin |
| PUT | `/api/mangas/:id` | Cập nhật manga | 👑 Admin |
| DELETE | `/api/mangas/:id` | Xóa manga | 👑 Admin |

### 📖 Chapter
| Method | Endpoint | Mô tả | Auth |
|--------|----------|-------|------|
| GET | `/api/mangas/:mangaId/chapters` | Danh sách chapter của manga | ❌ |
| GET | `/api/chapters/:id` | Chi tiết chapter | ❌ |
| POST | `/api/chapters` | Tạo chapter mới | 👑 Admin |
| DELETE | `/api/chapters/:id` | Xóa chapter | 👑 Admin |

### 💬 Comment
| Method | Endpoint | Mô tả | Auth |
|--------|----------|-------|------|
| GET | `/api/mangas/:mangaId/comments` | Danh sách bình luận | ❌ |
| POST | `/api/mangas/:mangaId/comments` | Đăng bình luận | ✅ |
| DELETE | `/api/comments/:id` | Xóa bình luận | ✅ |

### 👤 User
| Method | Endpoint | Mô tả | Auth |
|--------|----------|-------|------|
| GET | `/api/users` | Danh sách user | 👑 Admin |
| GET | `/api/users/favorites` | Manga yêu thích | ✅ |
| PUT | `/api/users/favorites/:mangaId` | Thêm/bỏ yêu thích | ✅ |

---

## 📝 Ví dụ Request

### Đăng ký
```json
POST /api/auth/register
{
  "username": "thachdattt",
  "email": "thachdat@gmail.com",
  "password": "123456"
}
```

### Đăng nhập
```json
POST /api/auth/login
{
  "email": "thachdat@gmail.com",
  "password": "123456"
}
```

### Lấy danh sách manga (có lọc)
```
GET /api/mangas?page=1&limit=10&genre=action&status=ongoing&search=one piece
```

### Tạo manga (Admin)
```json
POST /api/mangas
Authorization: Bearer <token>
{
  "title": "One Piece",
  "slug": "one-piece",
  "description": "Hành trình tìm kho báu của Luffy",
  "author": "Eiichiro Oda",
  "genres": ["action", "adventure", "fantasy"],
  "status": "ongoing"
}
```

---

## 📦 Response format chuẩn

### Thành công
```json
{
  "success": true,
  "message": "Lấy danh sách manga thành công",
  "data": [...],
  "pagination": {
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10
  }
}
```

### Lỗi
```json
{
  "success": false,
  "message": "Mô tả lỗi cụ thể"
}
```

---

## 👨‍💻 Tác giả

**thachdattt-cloud** — [GitHub](https://github.com/thachdattt-cloud)
