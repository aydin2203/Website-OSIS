const express = require('express');
const router = express.Router();
const persetujanController = require('../controllers/persetujanController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/persetujans - Mengambil semua proyek
router.get('/', persetujanController.getAllpersetujans);

// GET /api/persetujans/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', persetujanController.getpersetujanById);

// POST /api/persetujans - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), persetujanController.createpersetujan);

// PUT /api/persetujans/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), persetujanController.updatepersetujan);

// DELETE /api/persetujans/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), persetujanController.deletepersetujan);

module.exports = router;