const express = require('express');
const router = express.Router();
const absensi_sesiController = require('../controllers/absensi_sesiController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/absensi_sesis - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), absensi_sesiController.getAllabsensi_sesis);

// GET /api/absensi_sesis/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), absensi_sesiController.getabsensi_sesiById);

// POST /api/absensi_sesis - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), absensi_sesiController.createabsensi_sesi);

// PUT /api/absensi_sesis/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), absensi_sesiController.updateabsensi_sesi);

// DELETE /api/absensi_sesis/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), absensi_sesiController.deleteabsensi_sesi);

module.exports = router;