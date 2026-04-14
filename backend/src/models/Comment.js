const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema(
  {
    manga:   { type: mongoose.Schema.Types.ObjectId, ref: 'Manga', required: true },
    user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true, maxlength: 1000 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Comment', CommentSchema);
