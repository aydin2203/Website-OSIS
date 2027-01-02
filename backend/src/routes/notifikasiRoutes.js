const express = require('express');
const router = express.Router();
const notifikasiController = require('../controllers/notifikasiController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/notifikasis - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), notifikasiController.getAllnotifikasis);

// GET /api/notifikasis/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), notifikasiController.getnotifikasiById);

// POST /api/notifikasis - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), notifikasiController.createnotifikasi);

// PUT /api/notifikasis/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), notifikasiController.updatenotifikasi);

// DELETE /api/notifikasis/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), notifikasiController.deletenotifikasi);

module.exports = router;