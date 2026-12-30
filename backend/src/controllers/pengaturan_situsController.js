const pengaturan_situsModel = require('../models/pengaturan_situsModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllpengaturan_situss = async (req, res) => {
    try {
        const pengaturan_situss = await pengaturan_situsModel.getAllpengaturan_situss();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: pengaturan_situss.length,
            data: pengaturan_situss
        });
    } catch (error) {
        console.error('Error getAllpengaturan_situss:', error.message);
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
const getpengaturan_situsById = async (req, res) => {
    try {
        const { id } = req.params;
        const pengaturan_situs = await pengaturan_situsModel.getpengaturan_situsById(id);

        if (!pengaturan_situs) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: pengaturan_situs
        });
    } catch (error) {
        console.error('Error getpengaturan_situsById:', error.message);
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
const createpengaturan_situs = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan bagian tidak kosong
        if (!data.bagian) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "bagian" wajib diisi!'
            });
        }

        const result = await pengaturan_situsModel.createpengaturan_situs(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createpengaturan_situs:', error.message);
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
const updatepengaturan_situs = async (req, res) => {
    try {
        const pengaturan_situss = await pengaturan_situsModel.getAllpengaturan_situss();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan bagian tidak kosong
        if (!data.bagian) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "bagian" wajib diisi!'
            });
        }

        const result = await pengaturan_situsModel.updatepengaturan_situs(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: pengaturan_situss
        });
    } catch (error) {
        console.error('Error updatepengaturan_situs:', error.message);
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
const deletepengaturan_situs = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pengaturan_situsModel.deletepengaturan_situs(id);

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
        console.error('Error deletepengaturan_situs:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllpengaturan_situss,
    getpengaturan_situsById,
    createpengaturan_situs,
    updatepengaturan_situs,
    deletepengaturan_situs
};