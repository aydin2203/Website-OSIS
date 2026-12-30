const admin_trialModel = require('../models/admin_trialModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAlladmin_trials = async (req, res) => {
    try {
        const admin_trials = await admin_trialModel.getAlladmin_trials();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: admin_trials.length,
            data: admin_trials
        });
    } catch (error) {
        console.error('Error getAlladmin_trials:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

// ==========================================
// 2. Mengambil satu proyek berdasarkan ID (GET BY ID)
// ==========================================
const getadmin_trialById = async (req, res) => {
    try {
        const { id } = req.params;
        const admin_trial = await admin_trialModel.getadmin_trialById(id);

        if (!admin_trial) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: admin_trial
        });
    } catch (error) {
        console.error('Error getadmin_trialById:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

// ==========================================
// 3. Menambahkan proyek baru (CREATE / POST)
// ==========================================
const createadmin_trial = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan user_id tidak kosong
        if (!data.user_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "user_id" wajib diisi!'
            });
        }

        const result = await admin_trialModel.createadmin_trial(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createadmin_trial:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

// ==========================================
// 4. Memperbarui data proyek (UPDATE / PUT)
// ==========================================
const updateadmin_trial = async (req, res) => {
    try {
        const admin_trials = await admin_trialModel.getAlladmin_trials();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan user_id tidak kosong
        if (!data.user_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "user_id" wajib diisi!'
            });
        }

        const result = await admin_trialModel.updateadmin_trial(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: admin_trials
        });
    } catch (error) {
        console.error('Error updateadmin_trial:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

// ==========================================
// 5. Menghapus proyek (DELETE)
// ==========================================
const deleteadmin_trial = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await admin_trialModel.deleteadmin_trial(id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Proyek berhasil dihapus.'
        });
    } catch (error) {
        console.error('Error deleteadmin_trial:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAlladmin_trials,
    getadmin_trialById,
    createadmin_trial,
    updateadmin_trial,
    deleteadmin_trial
};