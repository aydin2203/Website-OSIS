const dokumentasiModel = require('../models/dokumentasiModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAlldokumentasis = async (req, res) => {
    try {
        const dokumentasis = await dokumentasiModel.getAlldokumentasis();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: dokumentasis.length,
            data: dokumentasis
        });
    } catch (error) {
        console.error('Error getAlldokumentasis:', error.message);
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
const getdokumentasiById = async (req, res) => {
    try {
        const { id } = req.params;
        const dokumentasi = await dokumentasiModel.getdokumentasiById(id);

        if (!dokumentasi) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: dokumentasi
        });
    } catch (error) {
        console.error('Error getdokumentasiById:', error.message);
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
const createdokumentasi = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan sesi_id tidak kosong
        if (!data.sesi_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "sesi_id" wajib diisi!'
            });
        }

        const result = await dokumentasiModel.createdokumentasi(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createdokumentasi:', error.message);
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
const updatedokumentasi = async (req, res) => {
    try {
        const dokumentasis = await dokumentasiModel.getAlldokumentasis();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan sesi_id tidak kosong
        if (!data.sesi_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "sesi_id" wajib diisi!'
            });
        }

        const result = await dokumentasiModel.updatedokumentasi(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: dokumentasis
        });
    } catch (error) {
        console.error('Error updatedokumentasi:', error.message);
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
const deletedokumentasi = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await dokumentasiModel.deletedokumentasi(id);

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
        console.error('Error deletedokumentasi:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAlldokumentasis,
    getdokumentasiById,
    createdokumentasi,
    updatedokumentasi,
    deletedokumentasi
};