const wrappedModel = require('../models/wrappedModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllwrappeds = async (req, res) => {
    try {
        const wrappeds = await wrappedModel.getAllwrappeds();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: wrappeds.length,
            data: wrappeds
        });
    } catch (error) {
        console.error('Error getAllwrappeds:', error.message);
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
const getwrappedById = async (req, res) => {
    try {
        const { id } = req.params;
        const wrapped = await wrappedModel.getwrappedById(id);

        if (!wrapped) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: wrapped
        });
    } catch (error) {
        console.error('Error getwrappedById:', error.message);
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
const createwrapped = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan bulan tidak kosong
        if (!data.bulan) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "bulan" wajib diisi!'
            });
        }

        const result = await wrappedModel.createwrapped(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createwrapped:', error.message);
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
const updatewrapped = async (req, res) => {
    try {
        const wrappeds = await wrappedModel.getAllwrappeds();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan bulan tidak kosong
        if (!data.bulan) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "bulan" wajib diisi!'
            });
        }

        const result = await wrappedModel.updatewrapped(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: wrappeds
        });
    } catch (error) {
        console.error('Error updatewrapped:', error.message);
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
const deletewrapped = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await wrappedModel.deletewrapped(id);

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
        console.error('Error deletewrapped:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllwrappeds,
    getwrappedById,
    createwrapped,
    updatewrapped,
    deletewrapped
};