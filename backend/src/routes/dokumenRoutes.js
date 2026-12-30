const express = require('express');
const router = express.Router();
const dokumenController = require('../controllers/dokumenController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/dokumens - Mengambil semua proyek
router.get('/', dokumenController.getAlldokumens);

// GET /api/dokumens/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', dokumenController.getdokumenById);

// POST /api/dokumens - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), dokumenController.createdokumen);

// PUT /api/dokumens/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), dokumenController.updatedokumen);

// DELETE /api/dokumens/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), dokumenController.deletedokumen);

module.exports = router;