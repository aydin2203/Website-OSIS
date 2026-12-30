const poin_jiwa_entriModel = require('../models/poin_jiwa_entriModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllpoin_jiwa_entris = async (req, res) => {
    try {
        const poin_jiwa_entris = await poin_jiwa_entriModel.getAllpoin_jiwa_entris();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: poin_jiwa_entris.length,
            data: poin_jiwa_entris
        });
    } catch (error) {
        console.error('Error getAllpoin_jiwa_entris:', error.message);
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
const getpoin_jiwa_entriById = async (req, res) => {
    try {
        const { id } = req.params;
        const poin_jiwa_entri = await poin_jiwa_entriModel.getpoin_jiwa_entriById(id);

        if (!poin_jiwa_entri) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: poin_jiwa_entri
        });
    } catch (error) {
        console.error('Error getpoin_jiwa_entriById:', error.message);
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
const createpoin_jiwa_entri = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan batch_id tidak kosong
        if (!data.batch_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "batch_id" wajib diisi!'
            });
        }

        const result = await poin_jiwa_entriModel.createpoin_jiwa_entri(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createpoin_jiwa_entri:', error.message);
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
const updatepoin_jiwa_entri = async (req, res) => {
    try {
        const poin_jiwa_entris = await poin_jiwa_entriModel.getAllpoin_jiwa_entris();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan batch_id tidak kosong
        if (!data.batch_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "batch_id" wajib diisi!'
            });
        }

        const result = await poin_jiwa_entriModel.updatepoin_jiwa_entri(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: poin_jiwa_entris
        });
    } catch (error) {
        console.error('Error updatepoin_jiwa_entri:', error.message);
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
const deletepoin_jiwa_entri = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await poin_jiwa_entriModel.deletepoin_jiwa_entri(id);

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
        console.error('Error deletepoin_jiwa_entri:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllpoin_jiwa_entris,
    getpoin_jiwa_entriById,
    createpoin_jiwa_entri,
    updatepoin_jiwa_entri,
    deletepoin_jiwa_entri
};