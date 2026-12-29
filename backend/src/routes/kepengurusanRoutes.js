const express = require('express');
const router = express.Router();
const kepengurusanController = require('../controllers/kepengurusanController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/kepengurusans - Mengambil semua proyek
router.get('/', kepengurusanController.getAllkepengurusans);

// GET /api/kepengurusans/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', kepengurusanController.getkepengurusanById);

// POST /api/kepengurusans - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), kepengurusanController.createkepengurusan);

// PUT /api/kepengurusans/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), kepengurusanController.updatekepengurusan);

// DELETE /api/kepengurusans/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), kepengurusanController.deletekepengurusan);

module.exports = router;