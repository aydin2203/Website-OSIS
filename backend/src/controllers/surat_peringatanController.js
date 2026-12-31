const surat_peringatanModel = require('../models/surat_peringatanModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllsurat_peringatans = async (req, res) => {
    try {
        const surat_peringatans = await surat_peringatanModel.getAllsurat_peringatans();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: surat_peringatans.length,
            data: surat_peringatans
        });
    } catch (error) {
        console.error('Error getAllsurat_peringatans:', error.message);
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
const getsurat_peringatanById = async (req, res) => {
    try {
        const { id } = req.params;
        const surat_peringatan = await surat_peringatanModel.getsurat_peringatanById(id);

        if (!surat_peringatan) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: surat_peringatan
        });
    } catch (error) {
        console.error('Error getsurat_peringatanById:', error.message);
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
const createsurat_peringatan = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan dokumen_id tidak kosong
        if (!data.dokumen_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "dokumen_id" wajib diisi!'
            });
        }

        const result = await surat_peringatanModel.createsurat_peringatan(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createsurat_peringatan:', error.message);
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
const updatesurat_peringatan = async (req, res) => {
    try {
        const surat_peringatans = await surat_peringatanModel.getAllsurat_peringatans();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan dokumen_id tidak kosong
        if (!data.dokumen_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "dokumen_id" wajib diisi!'
            });
        }

        const result = await surat_peringatanModel.updatesurat_peringatan(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: surat_peringatans
        });
    } catch (error) {
        console.error('Error updatesurat_peringatan:', error.message);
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
const deletesurat_peringatan = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await surat_peringatanModel.deletesurat_peringatan(id);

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
        console.error('Error deletesurat_peringatan:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllsurat_peringatans,
    getsurat_peringatanById,
    createsurat_peringatan,
    updatesurat_peringatan,
    deletesurat_peringatan
};