const mongoose = require('mongoose');
const slugify = require('slugify');

const MangaSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true }, // Không bắt buộc required vì sẽ tự tạo
    description: { type: String, default: '' },
    cover: { type: String, default: '' },
    author: { type: String, default: 'Đang cập nhật' },
    genres: [{ type: String }],
    status: { type: String, enum: ['ongoing', 'completed'], default: 'ongoing' },
    views: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 10 },
  },
  { timestamps: true }
);

// Tự tạo slug trước khi lưu
MangaSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

module.exports = mongoose.model('Manga', MangaSchema);