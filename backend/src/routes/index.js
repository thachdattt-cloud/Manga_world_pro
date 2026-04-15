const express  = require('express');
const router   = express.Router();

const authController    = require('../controllers/authController');
const mangaController   = require('../controllers/mangaController');
const chapterController = require('../controllers/chapterController');
const commentController = require('../controllers/commentController');
const userController    = require('../controllers/userController');
const { protect, adminOnly } = require('../middlewares/auth');

// ==================== AUTH ====================
router.post('/auth/register', authController.register);
router.post('/auth/login',    authController.login);
router.get('/auth/me',        protect, authController.getMe);

// ==================== MANGA ====================
router.get('/mangas',          mangaController.getAll);
// QUAN TRỌNG: /mangas/top phải đứng TRƯỚC /mangas/:slug
router.get('/mangas/top',      mangaController.getTop);
router.get('/mangas/:slug',    mangaController.getOne);
router.post('/mangas',         protect, adminOnly, mangaController.create);
router.put('/mangas/:id',      protect, adminOnly, mangaController.update);
router.delete('/mangas/:id',   protect, adminOnly, mangaController.remove);

// ==================== CHAPTER ====================
router.get('/mangas/:mangaId/chapters', chapterController.getByManga);
router.get('/chapters/:id',             chapterController.getOne);
router.post('/chapters',                protect, adminOnly, chapterController.create);
router.delete('/chapters/:id',          protect, adminOnly, chapterController.remove);

// ==================== COMMENT ====================
router.get('/mangas/:mangaId/comments',  commentController.getByManga);
router.post('/mangas/:mangaId/comments', protect, commentController.create);
router.delete('/comments/:id',           protect, commentController.remove);

// ==================== USER ====================
router.get('/users',                    protect, adminOnly, userController.getAll);
router.get('/users/favorites',          protect, userController.getFavorites);
router.put('/users/favorites/:mangaId', protect, userController.toggleFavorite);

module.exports = router;
