const tugasModel = require('../models/tugasModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAlltugass = async (req, res) => {
    try {
        const tugass = await tugasModel.getAlltugass();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: tugass.length,
            data: tugass
        });
    } catch (error) {
        console.error('Error getAlltugass:', error.message);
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
const gettugasById = async (req, res) => {
    try {
        const { id } = req.params;
        const tugas = await tugasModel.gettugasById(id);

        if (!tugas) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: tugas
        });
    } catch (error) {
        console.error('Error gettugasById:', error.message);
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
const createtugas = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await tugasModel.createtugas(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createtugas:', error.message);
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
const updatetugas = async (req, res) => {
    try {
        const tugass = await tugasModel.getAlltugass();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await tugasModel.updatetugas(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: tugass
        });
    } catch (error) {
        console.error('Error updatetugas:', error.message);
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
const deletetugas = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await tugasModel.deletetugas(id);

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
        console.error('Error deletetugas:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAlltugass,
    gettugasById,
    createtugas,
    updatetugas,
    deletetugas
};