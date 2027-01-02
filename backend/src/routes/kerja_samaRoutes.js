const express = require('express');
const router = express.Router();
const { batasi } = require('../middleware/rateLimit');
const kerja_samaController = require('../controllers/kerja_samaController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/kerja_samas - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin'), kerja_samaController.getAllkerja_samas);

// GET /api/kerja_samas/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin'), kerja_samaController.getkerja_samaById);

// POST /api/kerja_samas - Menambahkan proyek baru
router.post('/', batasi(5, 15), kerja_samaController.createkerja_sama);

// PUT /api/kerja_samas/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), kerja_samaController.updatekerja_sama);

// DELETE /api/kerja_samas/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), kerja_samaController.deletekerja_sama);

module.exports = router;