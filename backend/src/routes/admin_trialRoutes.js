const express = require('express');
const router = express.Router();
const admin_trialController = require('../controllers/admin_trialController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// GET /api/admin_trials - Mengambil semua proyek
router.get('/', verifyToken, authorizeRoles('admin'), admin_trialController.getAlladmin_trials);

// GET /api/admin_trials/:id - Mengambil satu proyek berdasarkan ID
router.get('/:id', verifyToken, authorizeRoles('admin'), admin_trialController.getadmin_trialById);

// POST /api/admin_trials - Menambahkan proyek baru
router.post('/', verifyToken, authorizeRoles('admin'), admin_trialController.createadmin_trial);

// PUT /api/admin_trials/:id - Memperbarui proyek berdasarkan ID
router.put('/:id', verifyToken, authorizeRoles('admin'), admin_trialController.updateadmin_trial);

// DELETE /api/admin_trials/:id - Menghapus proyek berdasarkan ID
router.delete('/:id', verifyToken, authorizeRoles('admin'), admin_trialController.deleteadmin_trial);

module.exports = router;