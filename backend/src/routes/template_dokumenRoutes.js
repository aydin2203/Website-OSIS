const express = require('express');
const router = express.Router();
const template_dokumenController = require('../controllers/template_dokumenController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/template_dokumens - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota'), template_dokumenController.getAlltemplate_dokumens);

// GET /api/template_dokumens/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota'), template_dokumenController.gettemplate_dokumenById);

// POST /api/template_dokumens - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), template_dokumenController.createtemplate_dokumen);

// PUT /api/template_dokumens/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), template_dokumenController.updatetemplate_dokumen);

// DELETE /api/template_dokumens/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), template_dokumenController.deletetemplate_dokumen);

module.exports = router;