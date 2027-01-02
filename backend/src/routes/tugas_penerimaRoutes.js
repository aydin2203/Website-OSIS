const express = require('express');
const router = express.Router();
const tugas_penerimaController = require('../controllers/tugas_penerimaController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/tugas_penerimas - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), tugas_penerimaController.getAlltugas_penerimas);

// GET /api/tugas_penerimas/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota', 'pembina'), tugas_penerimaController.gettugas_penerimaById);

// POST /api/tugas_penerimas - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), tugas_penerimaController.createtugas_penerima);

// PUT /api/tugas_penerimas/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), tugas_penerimaController.updatetugas_penerima);

// DELETE /api/tugas_penerimas/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), tugas_penerimaController.deletetugas_penerima);

module.exports = router;