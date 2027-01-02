const express = require('express');
const router = express.Router();
const tugasController = require('../controllers/tugasController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/tugass - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), tugasController.getAlltugass);

// GET /api/tugass/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), tugasController.gettugasById);

// POST /api/tugass - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin', 'pembina'), tugasController.createtugas);

// PUT /api/tugass/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin', 'pembina'), tugasController.updatetugas);

// DELETE /api/tugass/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin', 'pembina'), tugasController.deletetugas);

module.exports = router;