const template_dokumenModel = require('../models/template_dokumenModel');

// ==========================================
// 1. Mengambil semua proyek (GET ALL)
// ==========================================
const getAlltemplate_dokumens = async (req, res) => {
    try {
        const template_dokumens = await template_dokumenModel.getAlltemplate_dokumens();

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil semua data proyek.',
            total: template_dokumens.length,
            data: template_dokumens
        });
    } catch (error) {
        console.error('Error getAlltemplate_dokumens:', error.message);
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
const gettemplate_dokumenById = async (req, res) => {
    try {
        const { id } = req.params;
        const template_dokumen = await template_dokumenModel.gettemplate_dokumenById(id);

        if (!template_dokumen) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Berhasil mengambil data proyek.',
            data: template_dokumen
        });
    } catch (error) {
        console.error('Error gettemplate_dokumenById:', error.message);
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
const createtemplate_dokumen = async (req, res) => {
    try {
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await template_dokumenModel.createtemplate_dokumen(data);

        res.status(201).json({
            success: true,
            message: 'Proyek baru berhasil ditambahkan!',
            data: { id: result.insertId }
        });
    } catch (error) {
        console.error('Error createtemplate_dokumen:', error.message);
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
const updatetemplate_dokumen = async (req, res) => {
    try {
        const template_dokumens = await template_dokumenModel.getAlltemplate_dokumens();
        const { id } = req.params;
        const data = req.body;

        // Validasi: pastikan nama tidak kosong
        if (!data.nama) {
            return res.status(400).json({
                success: false,
                message: 'Kolom "nama" wajib diisi!'
            });
        }

        const result = await template_dokumenModel.updatetemplate_dokumen(id, data);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: `Proyek dengan ID ${id} tidak ditemukan.`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Data proyek berhasil diperbarui.',
            data: template_dokumens
        });
    } catch (error) {
        console.error('Error updatetemplate_dokumen:', error.message);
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
const deletetemplate_dokumen = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await template_dokumenModel.deletetemplate_dokumen(id);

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
        console.error('Error deletetemplate_dokumen:', error.message);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan pada server.',
            error: error.message
        });
    }
};

module.exports = {
    getAlltemplate_dokumens,
    gettemplate_dokumenById,
    createtemplate_dokumen,
    updatetemplate_dokumen,
    deletetemplate_dokumen
};