const mitraModel = require('../models/mitraModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllmitras = async (req, res) => {
    try {
        const mitras = await mitraModel.getAllmitras();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: mitras.length,
            data: mitras
        });
    } catch (error) {
        console.error('Error getAllmitras:', error.message);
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
const getmitraById = async (req, res) => {
    try {
        const { id } = req.params;
        const mitra = await mitraModel.getmitraById(id);

        if (!mitra) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: mitra
        });
    } catch (error) {
        console.error('Error getmitraById:', error.message);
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
const createmitra = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await mitraModel.createmitra(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createmitra:', error.message);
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
const updatemitra = async (req, res) => {
    try {
        const mitras = await mitraModel.getAllmitras();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await mitraModel.updatemitra(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: mitras
        });
    } catch (error) {
        console.error('Error updatemitra:', error.message);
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
const deletemitra = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await mitraModel.deletemitra(id);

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
        console.error('Error deletemitra:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllmitras,
    getmitraById,
    createmitra,
    updatemitra,
    deletemitra
};