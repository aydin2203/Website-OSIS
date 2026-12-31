const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAlltemplate_dokumens = async () => {
    const [rows] = await db.query('SELECT * FROM template_dokumen ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const gettemplate_dokumenById = async (id) => {
    const [rows] = await db.query('SELECT * FROM template_dokumen WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createtemplate_dokumen = async (data) => {
    const { jenis, nama, file_path, diunggah_oleh } = data;

    const [result] = await db.query(
        `INSERT INTO template_dokumen (jenis, nama, file_path, diunggah_oleh) 
         VALUES (?, ?, ?, ?)`,
        [jenis, nama, file_path, diunggah_oleh]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatetemplate_dokumen = async (id, data) => {
    const { jenis, nama, file_path, diunggah_oleh } = data;

    const [result] = await db.query(
        `UPDATE template_dokumen SET 
         jenis = ?, nama = ?, file_path = ?, diunggah_oleh = ? 
         WHERE id = ?`,
        [jenis, nama, file_path, diunggah_oleh]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletetemplate_dokumen = async (id) => {
    const [result] = await db.query('DELETE FROM template_dokumen WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAlltemplate_dokumens,
    gettemplate_dokumenById,
    createtemplate_dokumen,
    updatetemplate_dokumen,
    deletetemplate_dokumen
};