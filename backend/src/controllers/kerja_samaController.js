const kerja_samaModel = require('../models/kerja_samaModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllkerja_samas = async (req, res) => {
    try {
        const kerja_samas = await kerja_samaModel.getAllkerja_samas();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: kerja_samas.length,
            data: kerja_samas
        });
    } catch (error) {
        console.error('Error getAllkerja_samas:', error.message);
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
const getkerja_samaById = async (req, res) => {
    try {
        const { id } = req.params;
        const kerja_sama = await kerja_samaModel.getkerja_samaById(id);

        if (!kerja_sama) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: kerja_sama
        });
    } catch (error) {
        console.error('Error getkerja_samaById:', error.message);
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
const createkerja_sama = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await kerja_samaModel.createkerja_sama(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createkerja_sama:', error.message);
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
const updatekerja_sama = async (req, res) => {
    try {
        const kerja_samas = await kerja_samaModel.getAllkerja_samas();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await kerja_samaModel.updatekerja_sama(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: kerja_samas
        });
    } catch (error) {
        console.error('Error updatekerja_sama:', error.message);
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
const deletekerja_sama = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await kerja_samaModel.deletekerja_sama(id);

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
        console.error('Error deletekerja_sama:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllkerja_samas,
    getkerja_samaById,
    createkerja_sama,
    updatekerja_sama,
    deletekerja_sama
};