const Chapter = require('../models/Chapter');
const Manga   = require('../models/Manga');

// GET /api/mangas/:mangaId/chapters
const getByManga = async (req, res) => {
  try {
    const chapters = await Chapter.find({ manga: req.params.mangaId })
      .sort({ chapterNumber: -1 })
      .select('-images');
    res.json({ success: true, data: chapters });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/chapters/:id
const getOne = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.id).populate('manga', 'title slug');
    if (!chapter) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy chapter' });
    }
    chapter.views += 1;
    await chapter.save();
    res.json({ success: true, data: chapter });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/chapters (admin)
const create = async (req, res) => {
  try {
    const { manga, chapterNumber, title, images } = req.body;

    if (!manga || !chapterNumber) {
      return res.status(400).json({ success: false, message: 'Thiếu manga hoặc số chapter' });
    }

    const mangaExists = await Manga.findById(manga);
    if (!mangaExists) {
      return res.status(404).json({ success: false, message: 'Manga không tồn tại' });
    }

    const chapter = await Chapter.create({ manga, chapterNumber, title, images });
    res.status(201).json({ success: true, message: 'Tạo chapter thành công', data: chapter });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/chapters/:id (admin)
const remove = async (req, res) => {
  try {
    const chapter = await Chapter.findByIdAndDelete(req.params.id);
    if (!chapter) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy chapter' });
    }
    res.json({ success: true, message: 'Xóa chapter thành công' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getByManga, getOne, create, remove };
