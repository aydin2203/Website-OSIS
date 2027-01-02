const express = require('express');
const router = express.Router();
const dokumentasiController = require('../controllers/dokumentasiController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/dokumentasis - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), dokumentasiController.getAlldokumentasis);

// GET /api/dokumentasis/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), dokumentasiController.getdokumentasiById);

// POST /api/dokumentasis - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin', 'anggota'), dokumentasiController.createdokumentasi);

// PUT /api/dokumentasis/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), dokumentasiController.updatedokumentasi);

// DELETE /api/dokumentasis/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), dokumentasiController.deletedokumentasi);

module.exports = router;