const mongoose = require('mongoose');

const ChapterSchema = new mongoose.Schema(
  {
    manga:        { type: mongoose.Schema.Types.ObjectId, ref: 'Manga', required: true },
    chapterNumber:{ type: Number, required: true },
    title:        { type: String, default: '' },
    images:       [{ type: String }],
    views:        { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Chapter', ChapterSchema);
