const beritaModel = require('../models/beritaModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllberitas = async (req, res) => {
    try {
        const beritas = await beritaModel.getAllberitas();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: beritas.length,
            data: beritas
        });
    } catch (error) {
        console.error('Error getAllberitas:', error.message);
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
const getberitaById = async (req, res) => {
    try {
        const { id } = req.params;
        const berita = await beritaModel.getberitaById(id);

        if (!berita) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: berita
        });
    } catch (error) {
        console.error('Error getberitaById:', error.message);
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
const createberita = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await beritaModel.createberita(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createberita:', error.message);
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
const updateberita = async (req, res) => {
    try {
        const beritas = await beritaModel.getAllberitas();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan judul tidak kosong
        if (!data.judul) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "judul" wajib diisi!'
            });
        }

        const result = await beritaModel.updateberita(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: beritas
        });
    } catch (error) {
        console.error('Error updateberita:', error.message);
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
const deleteberita = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await beritaModel.deleteberita(id);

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
        console.error('Error deleteberita:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllberitas,
    getberitaById,
    createberita,
    updateberita,
    deleteberita
};