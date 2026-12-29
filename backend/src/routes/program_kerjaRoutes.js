const express = require('express');
const router = express.Router();
const program_kerjaController = require('../controllers/program_kerjaController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/program_kerjas - Mengambil semua proyek
router.get('/', program_kerjaController.getAllprogram_kerjas);

// GET /api/program_kerjas/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', program_kerjaController.getprogram_kerjaById);

// POST /api/program_kerjas - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), program_kerjaController.createprogram_kerja);

// PUT /api/program_kerjas/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), program_kerjaController.updateprogram_kerja);

// DELETE /api/program_kerjas/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), program_kerjaController.deleteprogram_kerja);

module.exports = router;