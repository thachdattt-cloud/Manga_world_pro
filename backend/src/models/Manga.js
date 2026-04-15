const mongoose = require('mongoose');

const MangaSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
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

// Tự tạo slug không cần slugify package
function makeSlug(str) {
  const map = {
    à:'a',á:'a',â:'a',ã:'a',ä:'a',å:'a',
    è:'e',é:'e',ê:'e',ë:'e',
    ì:'i',í:'i',î:'i',ï:'i',
    ò:'o',ó:'o',ô:'o',õ:'o',ö:'o',ø:'o',
    ù:'u',ú:'u',û:'u',ü:'u',
    ý:'y',ÿ:'y',
    ñ:'n',ç:'c',
    // Tiếng Việt
    ắ:'a',ặ:'a',ầ:'a',ấ:'a',ẩ:'a',ẫ:'a',ậ:'a',ả:'a',ã:'a',
    ằ:'a',ẳ:'a',ẵ:'a',ă:'a',â:'a',
    đ:'d',
    ế:'e',ề:'e',ể:'e',ễ:'e',ệ:'e',ẻ:'e',ẽ:'e',
    ị:'i',ỉ:'i',ĩ:'i',
    ố:'o',ồ:'o',ổ:'o',ỗ:'o',ộ:'o',ớ:'o',ờ:'o',ở:'o',ỡ:'o',ợ:'o',ỏ:'o',õ:'o',
    ư:'u',ứ:'u',ừ:'u',ử:'u',ữ:'u',ự:'u',ủ:'u',ũ:'u',
    ứ:'u',ừ:'u',
    ý:'y',ỳ:'y',ỷ:'y',ỹ:'y',ỵ:'y',
  };
  return str.toLowerCase()
    .replace(/[^\u0000-\u007E]/g, c => map[c] || '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

MangaSchema.pre('save', function (next) {
  if (this.isModified('title') || !this.slug) {
    this.slug = makeSlug(this.title) + '-' + Date.now().toString(36);
  }
  next();
});

// Cũng tạo slug khi dùng findOneAndUpdate / create qua update
MangaSchema.pre('findOneAndUpdate', function (next) {
  const update = this.getUpdate();
  if (update && update.title && !update.slug) {
    update.slug = makeSlug(update.title) + '-' + Date.now().toString(36);
  }
  next();
});

module.exports = mongoose.model('Manga', MangaSchema);
