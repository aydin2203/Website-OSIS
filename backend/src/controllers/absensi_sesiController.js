const absensi_sesiModel = require('../models/absensi_sesiModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllabsensi_sesis = async (req, res) => {
    try {
        const absensi_sesis = await absensi_sesiModel.getAllabsensi_sesis();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: absensi_sesis.length,
            data: absensi_sesis
        });
    } catch (error) {
        console.error('Error getAllabsensi_sesis:', error.message);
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
const getabsensi_sesiById = async (req, res) => {
    try {
        const { id } = req.params;
        const absensi_sesi = await absensi_sesiModel.getabsensi_sesiById(id);

        if (!absensi_sesi) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: absensi_sesi
        });
    } catch (error) {
        console.error('Error getabsensi_sesiById:', error.message);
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
const createabsensi_sesi = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await absensi_sesiModel.createabsensi_sesi(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createabsensi_sesi:', error.message);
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
const updateabsensi_sesi = async (req, res) => {
    try {
        const absensi_sesis = await absensi_sesiModel.getAllabsensi_sesis();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await absensi_sesiModel.updateabsensi_sesi(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: absensi_sesis
        });
    } catch (error) {
        console.error('Error updateabsensi_sesi:', error.message);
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
const deleteabsensi_sesi = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await absensi_sesiModel.deleteabsensi_sesi(id);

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
        console.error('Error deleteabsensi_sesi:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllabsensi_sesis,
    getabsensi_sesiById,
    createabsensi_sesi,
    updateabsensi_sesi,
    deleteabsensi_sesi
};