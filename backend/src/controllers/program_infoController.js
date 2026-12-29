const program_infoModel = require('../models/program_infoModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAllprogram_infos = async (req, res) => {
    try {
        const program_infos = await program_infoModel.getAllprogram_infos();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: program_infos.length,
            data: program_infos
        });
    } catch (error) {
        console.error('Error getAllprogram_infos:', error.message);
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
const getprogram_infoById = async (req, res) => {
    try {
        const { id } = req.params;
        const program_info = await program_infoModel.getprogram_infoById(id);

        if (!program_info) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: program_info
        });
    } catch (error) {
        console.error('Error getprogram_infoById:', error.message);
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
const createprogram_info = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan program_id tidak kosong
        if (!data.program_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "program_id" wajib diisi!'
            });
        }

        const result = await program_infoModel.createprogram_info(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createprogram_info:', error.message);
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
const updateprogram_info = async (req, res) => {
    try {
        const program_infos = await program_infoModel.getAllprogram_infos();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan program_id tidak kosong
        if (!data.program_id) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "program_id" wajib diisi!'
            });
        }

        const result = await program_infoModel.updateprogram_info(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: program_infos
        });
    } catch (error) {
        console.error('Error updateprogram_info:', error.message);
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
const deleteprogram_info = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await program_infoModel.deleteprogram_info(id);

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
        console.error('Error deleteprogram_info:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAllprogram_infos,
    getprogram_infoById,
    createprogram_info,
    updateprogram_info,
    deleteprogram_info
};