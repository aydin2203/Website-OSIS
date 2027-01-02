const express = require('express');
const router = express.Router();
const agendaController = require('../controllers/agendaController');
const { verifyToken, optionalAuth, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/agendas - Mengambil semua proyek
router.get('/', optionalAuth, agendaController.getAllagendas);

// GET /api/agendas/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', optionalAuth, agendaController.getagendaById);

// POST /api/agendas - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), agendaController.createagenda);

// PUT /api/agendas/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), agendaController.updateagenda);

// DELETE /api/agendas/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), agendaController.deleteagenda);

module.exports = router;