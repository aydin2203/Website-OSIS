const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/authMiddleware');

// 1. Endpoint Publik (Siapapun bisa akses)
router.post('/register', authController.register);
router.post('/login', authController.login);

// 2. Endpoint Terproteksi Autentikasi (Harus login & menyertakan Token JWT)
router.get('/me', verifyToken, authController.getMyProfile);
router.get('/users', verifyToken, authController.getAllUsers)

module.exports = router;