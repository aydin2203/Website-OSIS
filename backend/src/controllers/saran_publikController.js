const saran_publikModel = require('../models/saran_publikModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllsaran_publiks = async (req, res) => {
    try {
        const saran_publiks = await saran_publikModel.getAllsaran_publiks();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: saran_publiks.length,
            data: saran_publiks
        });
    } catch (error) {
        console.error('Error getAllsaran_publiks:', error.message);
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
const getsaran_publikById = async (req, res) => {
    try {
        const { id } = req.params;
        const saran_publik = await saran_publikModel.getsaran_publikById(id);

        if (!saran_publik) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: saran_publik
        });
    } catch (error) {
        console.error('Error getsaran_publikById:', error.message);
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
const createsaran_publik = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await saran_publikModel.createsaran_publik(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createsaran_publik:', error.message);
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
const updatesaran_publik = async (req, res) => {
    try {
        const saran_publiks = await saran_publikModel.getAllsaran_publiks();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await saran_publikModel.updatesaran_publik(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: saran_publiks
        });
    } catch (error) {
        console.error('Error updatesaran_publik:', error.message);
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
const deletesaran_publik = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await saran_publikModel.deletesaran_publik(id);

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
        console.error('Error deletesaran_publik:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllsaran_publiks,
    getsaran_publikById,
    createsaran_publik,
    updatesaran_publik,
    deletesaran_publik
};