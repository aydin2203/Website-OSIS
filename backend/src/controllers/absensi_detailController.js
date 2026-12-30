const absensi_detailModel = require('../models/absensi_detailModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllabsensi_details = async (req, res) => {
    try {
        const absensi_details = await absensi_detailModel.getAllabsensi_details();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: absensi_details.length,
            data: absensi_details
        });
    } catch (error) {
        console.error('Error getAllabsensi_details:', error.message);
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
const getabsensi_detailById = async (req, res) => {
    try {
        const { id } = req.params;
        const absensi_detail = await absensi_detailModel.getabsensi_detailById(id);

        if (!absensi_detail) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: absensi_detail
        });
    } catch (error) {
        console.error('Error getabsensi_detailById:', error.message);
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
const createabsensi_detail = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan sesi_id tidak kosong
        if (!data.sesi_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "sesi_id" wajib diisi!'
            });
        }

        const result = await absensi_detailModel.createabsensi_detail(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createabsensi_detail:', error.message);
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
const updateabsensi_detail = async (req, res) => {
    try {
        const absensi_details = await absensi_detailModel.getAllabsensi_details();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan sesi_id tidak kosong
        if (!data.sesi_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "sesi_id" wajib diisi!'
            });
        }

        const result = await absensi_detailModel.updateabsensi_detail(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: absensi_details
        });
    } catch (error) {
        console.error('Error updateabsensi_detail:', error.message);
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
const deleteabsensi_detail = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await absensi_detailModel.deleteabsensi_detail(id);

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
        console.error('Error deleteabsensi_detail:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllabsensi_details,
    getabsensi_detailById,
    createabsensi_detail,
    updateabsensi_detail,
    deleteabsensi_detail
};