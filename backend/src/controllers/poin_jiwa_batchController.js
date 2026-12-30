const poin_jiwa_batchModel = require('../models/poin_jiwa_batchModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllpoin_jiwa_batchs = async (req, res) => {
    try {
        const poin_jiwa_batchs = await poin_jiwa_batchModel.getAllpoin_jiwa_batchs();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: poin_jiwa_batchs.length,
            data: poin_jiwa_batchs
        });
    } catch (error) {
        console.error('Error getAllpoin_jiwa_batchs:', error.message);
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
const getpoin_jiwa_batchById = async (req, res) => {
    try {
        const { id } = req.params;
        const poin_jiwa_batch = await poin_jiwa_batchModel.getpoin_jiwa_batchById(id);

        if (!poin_jiwa_batch) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: poin_jiwa_batch
        });
    } catch (error) {
        console.error('Error getpoin_jiwa_batchById:', error.message);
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
const createpoin_jiwa_batch = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan kode tidak kosong
        if (!data.kode) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "kode" wajib diisi!'
            });
        }

        const result = await poin_jiwa_batchModel.createpoin_jiwa_batch(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createpoin_jiwa_batch:', error.message);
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
const updatepoin_jiwa_batch = async (req, res) => {
    try {
        const poin_jiwa_batchs = await poin_jiwa_batchModel.getAllpoin_jiwa_batchs();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan kode tidak kosong
        if (!data.kode) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "kode" wajib diisi!'
            });
        }

        const result = await poin_jiwa_batchModel.updatepoin_jiwa_batch(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: poin_jiwa_batchs
        });
    } catch (error) {
        console.error('Error updatepoin_jiwa_batch:', error.message);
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
const deletepoin_jiwa_batch = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await poin_jiwa_batchModel.deletepoin_jiwa_batch(id);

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
        console.error('Error deletepoin_jiwa_batch:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllpoin_jiwa_batchs,
    getpoin_jiwa_batchById,
    createpoin_jiwa_batch,
    updatepoin_jiwa_batch,
    deletepoin_jiwa_batch
};