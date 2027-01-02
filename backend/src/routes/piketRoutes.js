const express = require('express');
const router = express.Router();
const piketController = require('../controllers/piketController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/pikets - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), piketController.getAllpikets);

// GET /api/pikets/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), piketController.getpiketById);

// POST /api/pikets - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), piketController.createpiket);

// PUT /api/pikets/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), piketController.updatepiket);

// DELETE /api/pikets/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), piketController.deletepiket);

module.exports = router;