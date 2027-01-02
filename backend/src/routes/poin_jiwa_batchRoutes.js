const express = require('express');
const router = express.Router();
const poin_jiwa_batchController = require('../controllers/poin_jiwa_batchController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/poin_jiwa_batchs - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin', 'anggota'), poin_jiwa_batchController.getAllpoin_jiwa_batchs);

// GET /api/poin_jiwa_batchs/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin', 'anggota'), poin_jiwa_batchController.getpoin_jiwa_batchById);

// POST /api/poin_jiwa_batchs - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), poin_jiwa_batchController.createpoin_jiwa_batch);

// PUT /api/poin_jiwa_batchs/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), poin_jiwa_batchController.updatepoin_jiwa_batch);

// DELETE /api/poin_jiwa_batchs/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), poin_jiwa_batchController.deletepoin_jiwa_batch);

module.exports = router;