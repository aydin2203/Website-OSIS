const periodeModel = require('../models/periodeModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllperiodes = async (req, res) => {
    try {
        const periodes = await periodeModel.getAllperiodes();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: periodes.length,
            data: periodes
        });
    } catch (error) {
        console.error('Error getAllperiodes:', error.message);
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
const getperiodeById = async (req, res) => {
    try {
        const { id } = req.params;
        const periode = await periodeModel.getperiodeById(id);

        if (!periode) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: periode
        });
    } catch (error) {
        console.error('Error getperiodeById:', error.message);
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
const createperiode = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await periodeModel.createperiode(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createperiode:', error.message);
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
const updateperiode = async (req, res) => {
    try {
        const periodes = await periodeModel.getAllperiodes();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await periodeModel.updateperiode(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: periodes
        });
    } catch (error) {
        console.error('Error updateperiode:', error.message);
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
const deleteperiode = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await periodeModel.deleteperiode(id);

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
        console.error('Error deleteperiode:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllperiodes,
    getperiodeById,
    createperiode,
    updateperiode,
    deleteperiode
};