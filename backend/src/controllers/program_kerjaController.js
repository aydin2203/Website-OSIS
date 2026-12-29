const program_kerjaModel = require('../models/program_kerjaModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllprogram_kerjas = async (req, res) => {
    try {
        const program_kerjas = await program_kerjaModel.getAllprogram_kerjas();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: program_kerjas.length,
            data: program_kerjas
        });
    } catch (error) {
        console.error('Error getAllprogram_kerjas:', error.message);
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
const getprogram_kerjaById = async (req, res) => {
    try {
        const { id } = req.params;
        const program_kerja = await program_kerjaModel.getprogram_kerjaById(id);

        if (!program_kerja) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: program_kerja
        });
    } catch (error) {
        console.error('Error getprogram_kerjaById:', error.message);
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
const createprogram_kerja = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await program_kerjaModel.createprogram_kerja(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createprogram_kerja:', error.message);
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
const updateprogram_kerja = async (req, res) => {
    try {
        const program_kerjas = await program_kerjaModel.getAllprogram_kerjas();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await program_kerjaModel.updateprogram_kerja(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: program_kerjas
        });
    } catch (error) {
        console.error('Error updateprogram_kerja:', error.message);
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
const deleteprogram_kerja = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await program_kerjaModel.deleteprogram_kerja(id);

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
        console.error('Error deleteprogram_kerja:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllprogram_kerjas,
    getprogram_kerjaById,
    createprogram_kerja,
    updateprogram_kerja,
    deleteprogram_kerja
};