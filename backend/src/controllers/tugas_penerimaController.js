const tugas_penerimaModel = require('../models/tugas_penerimaModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAlltugas_penerimas = async (req, res) => {
    try {
        const tugas_penerimas = await tugas_penerimaModel.getAlltugas_penerimas();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: tugas_penerimas.length,
            data: tugas_penerimas
        });
    } catch (error) {
        console.error('Error getAlltugas_penerimas:', error.message);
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
const gettugas_penerimaById = async (req, res) => {
    try {
        const { id } = req.params;
        const tugas_penerima = await tugas_penerimaModel.gettugas_penerimaById(id);

        if (!tugas_penerima) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: tugas_penerima
        });
    } catch (error) {
        console.error('Error gettugas_penerimaById:', error.message);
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
const createtugas_penerima = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan tugas_id tidak kosong
        if (!data.tugas_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "tugas_id" wajib diisi!'
            });
        }

        const result = await tugas_penerimaModel.createtugas_penerima(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createtugas_penerima:', error.message);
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
const updatetugas_penerima = async (req, res) => {
    try {
        const tugas_penerimas = await tugas_penerimaModel.getAlltugas_penerimas();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan tugas_id tidak kosong
        if (!data.tugas_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "tugas_id" wajib diisi!'
            });
        }

        const result = await tugas_penerimaModel.updatetugas_penerima(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: tugas_penerimas
        });
    } catch (error) {
        console.error('Error updatetugas_penerima:', error.message);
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
const deletetugas_penerima = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await tugas_penerimaModel.deletetugas_penerima(id);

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
        console.error('Error deletetugas_penerima:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAlltugas_penerimas,
    gettugas_penerimaById,
    createtugas_penerima,
    updatetugas_penerima,
    deletetugas_penerima
};