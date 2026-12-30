const piket_petugasModel = require('../models/piket_petugasModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllpiket_petugass = async (req, res) => {
    try {
        const piket_petugass = await piket_petugasModel.getAllpiket_petugass();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: piket_petugass.length,
            data: piket_petugass
        });
    } catch (error) {
        console.error('Error getAllpiket_petugass:', error.message);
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
const getpiket_petugasById = async (req, res) => {
    try {
        const { id } = req.params;
        const piket_petugas = await piket_petugasModel.getpiket_petugasById(id);

        if (!piket_petugas) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: piket_petugas
        });
    } catch (error) {
        console.error('Error getpiket_petugasById:', error.message);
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
const createpiket_petugas = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan piket_id tidak kosong
        if (!data.piket_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "piket_id" wajib diisi!'
            });
        }

        const result = await piket_petugasModel.createpiket_petugas(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createpiket_petugas:', error.message);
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
const updatepiket_petugas = async (req, res) => {
    try {
        const piket_petugass = await piket_petugasModel.getAllpiket_petugass();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan piket_id tidak kosong
        if (!data.piket_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "piket_id" wajib diisi!'
            });
        }

        const result = await piket_petugasModel.updatepiket_petugas(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: piket_petugass
        });
    } catch (error) {
        console.error('Error updatepiket_petugas:', error.message);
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
const deletepiket_petugas = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await piket_petugasModel.deletepiket_petugas(id);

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
        console.error('Error deletepiket_petugas:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllpiket_petugass,
    getpiket_petugasById,
    createpiket_petugas,
    updatepiket_petugas,
    deletepiket_petugas
};