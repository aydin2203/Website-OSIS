const express = require('express');
const router = express.Router();
const { batasi } = require('../middleware/rateLimit');
const authController = require('../controllers/authController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// 1. Endpoint Publik (Siapapun bisa akses)
router.post('/register', batasi(10, 60), authController.register);
router.post('/login', batasi(20, 15), authController.login);

// 2. Endpoint Terproteksi Autentikasi (Harus login & menyertakan Token JWT)
router.get('/me', verifyToken, authController.getMyProfile);
router.get('/users', verifyToken, authorizeRoles('admin'), authController.getAllUsers);

router.put('/users/:id', verifyToken, authorizeRoles('admin'), authController.updateUser);
router.delete('/users/:id', verifyToken, authorizeRoles('admin'), authController.deleteUser);

module.exports = router;