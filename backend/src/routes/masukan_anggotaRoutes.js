const express = require('express');
const router = express.Router();
const masukan_anggotaController = require('../controllers/masukan_anggotaController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/masukan_anggotas - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin'), masukan_anggotaController.getAllmasukan_anggotas);

// GET /api/masukan_anggotas/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin'), masukan_anggotaController.getmasukan_anggotaById);

// POST /api/masukan_anggotas - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('anggota', 'admin'), masukan_anggotaController.createmasukan_anggota);

// PUT /api/masukan_anggotas/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), masukan_anggotaController.updatemasukan_anggota);

// DELETE /api/masukan_anggotas/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), masukan_anggotaController.deletemasukan_anggota);

module.exports = router;