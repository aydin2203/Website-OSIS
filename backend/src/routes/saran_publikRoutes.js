const express = require('express');
const router = express.Router();
const { batasi } = require('../middleware/rateLimit');
const saran_publikController = require('../controllers/saran_publikController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/saran_publiks - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin'), saran_publikController.getAllsaran_publiks);

// GET /api/saran_publiks/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin'), saran_publikController.getsaran_publikById);

// POST /api/saran_publiks - Menambahkan proyek baru
router.post('/', batasi(5, 15), saran_publikController.createsaran_publik);

// PUT /api/saran_publiks/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), saran_publikController.updatesaran_publik);

// DELETE /api/saran_publiks/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), saran_publikController.deletesaran_publik);

module.exports = router;