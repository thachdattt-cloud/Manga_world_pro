const Manga = require('../models/Manga');

// GET /api/mangas?page=1&limit=10&genre=action&status=ongoing&search=one piece
const getAll = async (req, res) => {
  try {
    const { page = 1, limit = 10, genre, status, search } = req.query;

    const filter = {};
    if (genre)  filter.genres = genre;
    if (status) filter.status = status;
    if (search) filter.title  = { $regex: search, $options: 'i' };

    const skip  = (page - 1) * limit;
    const total = await Manga.countDocuments(filter);
    const mangas = await Manga.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      data: mangas,
      pagination: {
        total,
        page:       Number(page),
        limit:      Number(limit),
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/mangas/top?limit=10
// PHẢI đứng TRƯỚC /:slug để không bị match sai
const getTop = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const mangas = await Manga.find().sort({ views: -1 }).limit(Number(limit));
    res.json({ success: true, data: mangas });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/mangas/:slug
const getOne = async (req, res) => {
  try {
    const manga = await Manga.findOneAndUpdate(
      { slug: req.params.slug },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!manga) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy manga' });
    }
    res.json({ success: true, data: manga });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/mangas (admin)
const create = async (req, res) => {
  try {
    const { title, slug, description, cover, author, genres, status } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Thiếu title' });
    }

    // Kiểm tra slug trùng nếu truyền vào
    if (slug) {
      const existed = await Manga.findOne({ slug });
      if (existed) {
        return res.status(400).json({ success: false, message: 'Slug đã tồn tại' });
      }
    }

    const manga = await Manga.create({ title, slug, description, cover, author, genres, status });
    res.status(201).json({ success: true, message: 'Tạo manga thành công', data: manga });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/mangas/:id (admin)
const update = async (req, res) => {
  try {
    const manga = await Manga.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!manga) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy manga' });
    }
    res.json({ success: true, message: 'Cập nhật thành công', data: manga });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/mangas/:id (admin)
const remove = async (req, res) => {
  try {
    const manga = await Manga.findByIdAndDelete(req.params.id);
    if (!manga) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy manga' });
    }
    res.json({ success: true, message: 'Xóa manga thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAll, getOne, create, update, remove, getTop };
