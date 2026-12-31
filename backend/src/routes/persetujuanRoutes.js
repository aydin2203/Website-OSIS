const express = require('express');
const router = express.Router();
const persetujuanController = require('../controllers/persetujuanController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/persetujuans - Mengambil semua proyek
router.get('/', persetujuanController.getAllpersetujuans);

// GET /api/persetujuans/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', persetujuanController.getpersetujuanById);

// POST /api/persetujuans - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), persetujuanController.createpersetujuan);

// PUT /api/persetujuans/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), persetujuanController.updatepersetujuan);

// DELETE /api/persetujuans/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), persetujuanController.deletepersetujuan);

module.exports = router;