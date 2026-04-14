const Comment = require('../models/Comment');

// GET /api/mangas/:mangaId/comments
const getByManga = async (req, res) => {
  try {
    const comments = await Comment.find({ manga: req.params.mangaId })
      .populate('user', 'username avatar')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: comments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/mangas/:mangaId/comments (cần đăng nhập)
const create = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: 'Nội dung bình luận không được trống' });
    }

    const comment = await Comment.create({
      manga:   req.params.mangaId,
      user:    req.user._id,
      content,
    });

    const populated = await comment.populate('user', 'username avatar');
    res.status(201).json({ success: true, message: 'Bình luận thành công', data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/comments/:id (chủ comment hoặc admin)
const remove = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy bình luận' });
    }

    const isOwner = comment.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: 'Bạn không có quyền xóa bình luận này' });
    }

    await comment.deleteOne();
    res.json({ success: true, message: 'Xóa bình luận thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getByManga, create, remove };
