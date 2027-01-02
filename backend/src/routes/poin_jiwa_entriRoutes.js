const express = require('express');
const router = express.Router();
const poin_jiwa_entriController = require('../controllers/poin_jiwa_entriController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/poin_jiwa_entris - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota'), poin_jiwa_entriController.getAllpoin_jiwa_entris);

// GET /api/poin_jiwa_entris/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota'), poin_jiwa_entriController.getpoin_jiwa_entriById);

// POST /api/poin_jiwa_entris - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin', 'anggota'), poin_jiwa_entriController.createpoin_jiwa_entri);

// PUT /api/poin_jiwa_entris/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), poin_jiwa_entriController.updatepoin_jiwa_entri);

// DELETE /api/poin_jiwa_entris/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), poin_jiwa_entriController.deletepoin_jiwa_entri);

module.exports = router;