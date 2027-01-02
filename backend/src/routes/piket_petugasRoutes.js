const express = require('express');
const router = express.Router();
const piket_petugasController = require('../controllers/piket_petugasController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/piket_petugass - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), piket_petugasController.getAllpiket_petugass);

// GET /api/piket_petugass/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), piket_petugasController.getpiket_petugasById);

// POST /api/piket_petugass - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), piket_petugasController.createpiket_petugas);

// PUT /api/piket_petugass/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), piket_petugasController.updatepiket_petugas);

// DELETE /api/piket_petugass/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), piket_petugasController.deletepiket_petugas);

module.exports = router;