const express = require('express');
const router = express.Router();
const mitraController = require('../controllers/mitraController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/mitras - Mengambil semua proyek
router.get('/', mitraController.getAllmitras);

// GET /api/mitras/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', mitraController.getmitraById);

// POST /api/mitras - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), mitraController.createmitra);

// PUT /api/mitras/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), mitraController.updatemitra);

// DELETE /api/mitras/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), mitraController.deletemitra);

module.exports = router;