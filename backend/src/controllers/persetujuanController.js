const persetujuanModel = require('../models/persetujuanModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllpersetujuans = async (req, res) => {
    try {
        const persetujuans = await persetujuanModel.getAllpersetujuans();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: persetujuans.length,
            data: persetujuans
        });
    } catch (error) {
        console.error('Error getAllpersetujuans:', error.message);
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
const getpersetujuanById = async (req, res) => {
    try {
        const { id } = req.params;
        const persetujuan = await persetujuanModel.getpersetujuanById(id);

        if (!persetujuan) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: persetujuan
        });
    } catch (error) {
        console.error('Error getpersetujuanById:', error.message);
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
const createpersetujuan = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan dokumen_id tidak kosong
        if (!data.dokumen_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "dokumen_id" wajib diisi!'
            });
        }

        const result = await persetujuanModel.createpersetujuan(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createpersetujuan:', error.message);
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
const updatepersetujuan = async (req, res) => {
    try {
        const persetujuans = await persetujuanModel.getAllpersetujuans();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan dokumen_id tidak kosong
        if (!data.dokumen_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "dokumen_id" wajib diisi!'
            });
        }

        const result = await persetujuanModel.updatepersetujuan(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: persetujuans
        });
    } catch (error) {
        console.error('Error updatepersetujuan:', error.message);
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
const deletepersetujuan = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await persetujuanModel.deletepersetujuan(id);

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
        console.error('Error deletepersetujuan:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllpersetujuans,
    getpersetujuanById,
    createpersetujuan,
    updatepersetujuan,
    deletepersetujuan
};