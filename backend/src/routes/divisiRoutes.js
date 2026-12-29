const express = require('express');
const router = express.Router();
const divisiController = require('../controllers/divisiController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/divisis - Mengambil semua proyek
router.get('/', divisiController.getAlldivisis);

// GET /api/divisis/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', divisiController.getdivisiById);

// POST /api/divisis - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), divisiController.createdivisi);

// PUT /api/divisis/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), divisiController.updatedivisi);

// DELETE /api/divisis/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), divisiController.deletedivisi);

module.exports = router;