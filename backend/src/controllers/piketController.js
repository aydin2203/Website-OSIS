const piketModel = require('../models/piketModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllpikets = async (req, res) => {
    try {
        const pikets = await piketModel.getAllpikets();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: pikets.length,
            data: pikets
        });
    } catch (error) {
        console.error('Error getAllpikets:', error.message);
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
const getpiketById = async (req, res) => {
    try {
        const { id } = req.params;
        const piket = await piketModel.getpiketById(id);

        if (!piket) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: piket
        });
    } catch (error) {
        console.error('Error getpiketById:', error.message);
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
const createpiket = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan tanggal tidak kosong
        if (!data.tanggal) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "tanggal" wajib diisi!'
            });
        }

        const result = await piketModel.createpiket(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createpiket:', error.message);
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
const updatepiket = async (req, res) => {
    try {
        const pikets = await piketModel.getAllpikets();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan tanggal tidak kosong
        if (!data.tanggal) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "tanggal" wajib diisi!'
            });
        }

        const result = await piketModel.updatepiket(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: pikets
        });
    } catch (error) {
        console.error('Error updatepiket:', error.message);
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
const deletepiket = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await piketModel.deletepiket(id);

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
        console.error('Error deletepiket:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllpikets,
    getpiketById,
    createpiket,
    updatepiket,
    deletepiket
};