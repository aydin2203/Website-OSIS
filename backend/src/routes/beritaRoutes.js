const express = require('express');
const router = express.Router();
const beritaController = require('../controllers/beritaController');
const { verifyToken, optionalAuth, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/beritas - Mengambil semua proyek
router.get('/', optionalAuth, beritaController.getAllberitas);

// GET /api/beritas/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', optionalAuth, beritaController.getberitaById);

// POST /api/beritas - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), beritaController.createberita);

// PUT /api/beritas/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), beritaController.updateberita);

// DELETE /api/beritas/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), beritaController.deleteberita);

module.exports = router;