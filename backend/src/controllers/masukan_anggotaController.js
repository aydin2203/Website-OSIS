const masukan_anggotaModel = require('../models/masukan_anggotaModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllmasukan_anggotas = async (req, res) => {
    try {
        const masukan_anggotas = await masukan_anggotaModel.getAllmasukan_anggotas();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: masukan_anggotas.length,
            data: masukan_anggotas
        });
    } catch (error) {
        console.error('Error getAllmasukan_anggotas:', error.message);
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
const getmasukan_anggotaById = async (req, res) => {
    try {
        const { id } = req.params;
        const masukan_anggota = await masukan_anggotaModel.getmasukan_anggotaById(id);

        if (!masukan_anggota) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: masukan_anggota
        });
    } catch (error) {
        console.error('Error getmasukan_anggotaById:', error.message);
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
const createmasukan_anggota = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan penerima_id tidak kosong
        if (!data.penerima_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "penerima_id" wajib diisi!'
            });
        }

        const result = await masukan_anggotaModel.createmasukan_anggota(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createmasukan_anggota:', error.message);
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
const updatemasukan_anggota = async (req, res) => {
    try {
        const masukan_anggotas = await masukan_anggotaModel.getAllmasukan_anggotas();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan penerima_id tidak kosong
        if (!data.penerima_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "penerima_id" wajib diisi!'
            });
        }

        const result = await masukan_anggotaModel.updatemasukan_anggota(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: masukan_anggotas
        });
    } catch (error) {
        console.error('Error updatemasukan_anggota:', error.message);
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
const deletemasukan_anggota = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await masukan_anggotaModel.deletemasukan_anggota(id);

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
        console.error('Error deletemasukan_anggota:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllmasukan_anggotas,
    getmasukan_anggotaById,
    createmasukan_anggota,
    updatemasukan_anggota,
    deletemasukan_anggota
};