const express = require('express');
const router = express.Router();
const absensi_detailController = require('../controllers/absensi_detailController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/absensi_details - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), absensi_detailController.getAllabsensi_details);

// GET /api/absensi_details/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), absensi_detailController.getabsensi_detailById);

// POST /api/absensi_details - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), absensi_detailController.createabsensi_detail);

// PUT /api/absensi_details/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), absensi_detailController.updateabsensi_detail);

// DELETE /api/absensi_details/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), absensi_detailController.deleteabsensi_detail);

module.exports = router;