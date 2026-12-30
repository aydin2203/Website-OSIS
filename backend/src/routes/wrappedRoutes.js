const express = require('express');
const router = express.Router();
const wrappedController = require('../controllers/wrappedController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/wrappeds - Mengambil semua proyek
router.get('/', wrappedController.getAllwrappeds);

// GET /api/wrappeds/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', wrappedController.getwrappedById);

// POST /api/wrappeds - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), wrappedController.createwrapped);

// PUT /api/wrappeds/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), wrappedController.updatewrapped);

// DELETE /api/wrappeds/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), wrappedController.deletewrapped);

module.exports = router;