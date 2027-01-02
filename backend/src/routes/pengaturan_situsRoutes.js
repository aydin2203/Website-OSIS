const express = require('express');
const router = express.Router();
const pengaturan_situsController = require('../controllers/pengaturan_situsController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/pengaturan_situss - Mengambil semua proyek
router.get('/', pengaturan_situsController.getAllpengaturan_situss);

// GET /api/pengaturan_situss/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', pengaturan_situsController.getpengaturan_situsById);

// POST /api/pengaturan_situss - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), pengaturan_situsController.createpengaturan_situs);

// PUT /api/pengaturan_situss/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), pengaturan_situsController.updatepengaturan_situs);

// DELETE /api/pengaturan_situss/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), pengaturan_situsController.deletepengaturan_situs);

module.exports = router;