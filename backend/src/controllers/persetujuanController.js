const persetujanModel = require('../models/persetujanModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllpersetujans = async (req, res) => {
    try {
        const persetujans = await persetujanModel.getAllpersetujans();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: persetujans.length,
            data: persetujans
        });
    } catch (error) {
        console.error('Error getAllpersetujans:', error.message);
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
const getpersetujanById = async (req, res) => {
    try {
        const { id } = req.params;
        const persetujan = await persetujanModel.getpersetujanById(id);

        if (!persetujan) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: persetujan
        });
    } catch (error) {
        console.error('Error getpersetujanById:', error.message);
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
const createpersetujan = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan dokumen_id tidak kosong
        if (!data.dokumen_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "dokumen_id" wajib diisi!'
            });
        }

        const result = await persetujanModel.createpersetujan(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createpersetujan:', error.message);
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
const updatepersetujan = async (req, res) => {
    try {
        const persetujans = await persetujanModel.getAllpersetujans();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan dokumen_id tidak kosong
        if (!data.dokumen_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "dokumen_id" wajib diisi!'
            });
        }

        const result = await persetujanModel.updatepersetujan(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: persetujans
        });
    } catch (error) {
        console.error('Error updatepersetujan:', error.message);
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
const deletepersetujan = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await persetujanModel.deletepersetujan(id);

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
        console.error('Error deletepersetujan:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllpersetujans,
    getpersetujanById,
    createpersetujan,
    updatepersetujan,
    deletepersetujan
};