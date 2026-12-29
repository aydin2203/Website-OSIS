const express = require('express');
const router = express.Router();
const program_infoController = require('../controllers/program_infoController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/program_infos - Mengambil semua proyek
router.get('/', program_infoController.getAllprogram_infos);

// GET /api/program_infos/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', program_infoController.getprogram_infoById);

// POST /api/program_infos - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), program_infoController.createprogram_info);

// PUT /api/program_infos/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), program_infoController.updateprogram_info);

// DELETE /api/program_infos/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), program_infoController.deleteprogram_info);

module.exports = router;