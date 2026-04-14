const User  = require('../models/User');
const Manga = require('../models/Manga');

// GET /api/users (admin)
const getAll = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/users/favorites/:mangaId (thêm/bỏ yêu thích)
const toggleFavorite = async (req, res) => {
  try {
    const user  = await User.findById(req.user._id);
    const manga = await Manga.findById(req.params.mangaId);

    if (!manga) {
      return res.status(404).json({ success: false, message: 'Không tìm thấy manga' });
    }

    const isFav = user.favorites.includes(req.params.mangaId);
    if (isFav) {
      user.favorites.pull(req.params.mangaId);
    } else {
      user.favorites.push(req.params.mangaId);
    }
    await user.save();

    res.json({
      success: true,
      message: isFav ? 'Đã bỏ yêu thích' : 'Đã thêm vào yêu thích',
      data: user.favorites,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/users/favorites
const getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('favorites', 'title slug cover');
    res.json({ success: true, data: user.favorites });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAll, toggleFavorite, getFavorites };
