const express = require('express');
const router = express.Router();
const surat_peringatanController = require('../controllers/surat_peringatanController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/surat_peringatans - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'pembina'), surat_peringatanController.getAllsurat_peringatans);

// GET /api/surat_peringatans/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'pembina'), surat_peringatanController.getsurat_peringatanById);

// POST /api/surat_peringatans - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), surat_peringatanController.createsurat_peringatan);

// PUT /api/surat_peringatans/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), surat_peringatanController.updatesurat_peringatan);

// DELETE /api/surat_peringatans/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), surat_peringatanController.deletesurat_peringatan);

module.exports = router;