const notifikasiModel = require('../models/notifikasiModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllnotifikasis = async (req, res) => {
    try {
        const notifikasis = await notifikasiModel.getAllnotifikasis();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: notifikasis.length,
            data: notifikasis
        });
    } catch (error) {
        console.error('Error getAllnotifikasis:', error.message);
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
const getnotifikasiById = async (req, res) => {
    try {
        const { id } = req.params;
        const notifikasi = await notifikasiModel.getnotifikasiById(id);

        if (!notifikasi) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: notifikasi
        });
    } catch (error) {
        console.error('Error getnotifikasiById:', error.message);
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
const createnotifikasi = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await notifikasiModel.createnotifikasi(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createnotifikasi:', error.message);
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
const updatenotifikasi = async (req, res) => {
    try {
        const notifikasis = await notifikasiModel.getAllnotifikasis();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await notifikasiModel.updatenotifikasi(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: notifikasis
        });
    } catch (error) {
        console.error('Error updatenotifikasi:', error.message);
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
const deletenotifikasi = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await notifikasiModel.deletenotifikasi(id);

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
        console.error('Error deletenotifikasi:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllnotifikasis,
    getnotifikasiById,
    createnotifikasi,
    updatenotifikasi,
    deletenotifikasi
};