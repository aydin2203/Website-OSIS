const divisiModel = require('../models/divisiModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAlldivisis = async (req, res) => {
    try {
        const divisis = await divisiModel.getAlldivisis();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: divisis.length,
            data: divisis
        });
    } catch (error) {
        console.error('Error getAlldivisis:', error.message);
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
const getdivisiById = async (req, res) => {
    try {
        const { id } = req.params;
        const divisi = await divisiModel.getdivisiById(id);

        if (!divisi) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: divisi
        });
    } catch (error) {
        console.error('Error getdivisiById:', error.message);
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
const createdivisi = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await divisiModel.createdivisi(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createdivisi:', error.message);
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
const updatedivisi = async (req, res) => {
    try {
        const divisis = await divisiModel.getAlldivisis();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await divisiModel.updatedivisi(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: divisis
        });
    } catch (error) {
        console.error('Error updatedivisi:', error.message);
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
const deletedivisi = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await divisiModel.deletedivisi(id);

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
        console.error('Error deletedivisi:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAlldivisis,
    getdivisiById,
    createdivisi,
    updatedivisi,
    deletedivisi
};