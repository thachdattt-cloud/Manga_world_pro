require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { connect } = require('./config/db');
const routes = require('./routes');
const { errorHandler, notFound } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3005;

// Kết nối Database
connect();

// Security Middlewares
// Tắt bớt các lớp chặn nghiêm ngặt của helmet để test cho dễ
app.use(helmet({
  crossOriginResourcePolicy: false,
  contentSecurityPolicy: false,
}));
app.use(cors()); // Cho phép tất cả các nguồn truy cập

// Rate Limiting (Chống spam request)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 200,
  message: { success: false, message: 'Quá nhiều request, thử lại sau 15 phút!' },
});
app.use('/api', limiter); // Chỉ áp dụng giới hạn cho các link API

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', routes);

app.get('/', (req, res) => {
  res.json({ success: true, message: '🎉 MangaWorld API is running!', version: '1.0.0' });
});

// Error Handling
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));