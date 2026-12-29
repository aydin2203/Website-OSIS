const express = require('express');
const router = express.Router();
const periodeController = require('../controllers/periodeController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/periodes - Mengambil semua proyek
router.get('/', periodeController.getAllperiodes);

// GET /api/periodes/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', periodeController.getperiodeById);

// POST /api/periodes - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), periodeController.createperiode);

// PUT /api/periodes/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), periodeController.updateperiode);

// DELETE /api/periodes/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), periodeController.deleteperiode);

module.exports = router;