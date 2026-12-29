const kepengurusanModel = require('../models/kepengurusanModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllkepengurusans = async (req, res) => {
    try {
        const kepengurusans = await kepengurusanModel.getAllkepengurusans();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: kepengurusans.length,
            data: kepengurusans
        });
    } catch (error) {
        console.error('Error getAllkepengurusans:', error.message);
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
const getkepengurusanById = async (req, res) => {
    try {
        const { id } = req.params;
        const kepengurusan = await kepengurusanModel.getkepengurusanById(id);

        if (!kepengurusan) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: kepengurusan
        });
    } catch (error) {
        console.error('Error getkepengurusanById:', error.message);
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
const createkepengurusan = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan user_id tidak kosong
        if (!data.user_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "id user" wajib diisi!'
            });
        }

        const result = await kepengurusanModel.createkepengurusan(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createkepengurusan:', error.message);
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
const updatekepengurusan = async (req, res) => {
    try {
        const kepengurusans = await kepengurusanModel.getAllkepengurusans();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan user_id tidak kosong
        if (!data.user_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "id user" wajib diisi!'
            });
        }

        const result = await kepengurusanModel.updatekepengurusan(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: kepengurusans
        });
    } catch (error) {
        console.error('Error updatekepengurusan:', error.message);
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
const deletekepengurusan = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await kepengurusanModel.deletekepengurusan(id);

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
        console.error('Error deletekepengurusan:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllkepengurusans,
    getkepengurusanById,
    createkepengurusan,
    updatekepengurusan,
    deletekepengurusan
};