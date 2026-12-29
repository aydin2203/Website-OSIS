const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllprogram_infos = async () => {
    const [rows] = await db.query('SELECT * FROM program_info ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getprogram_infoById = async (id) => {
    const [rows] = await db.query('SELECT * FROM program_info WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createprogram_info = async (data) => {
    const { program_id, tipe, judul, isi, urutan } = data;

    const [result] = await db.query(
        `INSERT INTO program_info (program_id, tipe, judul, isi, urutan) 
         VALUES (?, ?, ?, ?, ?)`,
        [program_id, tipe, judul, isi, urutan]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updateprogram_info = async (id, data) => {
    const { program_id, tipe, judul, isi, urutan } = data;

    const [result] = await db.query(
        `UPDATE program_info SET 
         program_id = ?, tipe = ?, judul = ?, isi = ?, urutan = ?
         WHERE id = ?`,
        [program_id, tipe, judul, isi, urutan, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deleteprogram_info = async (id) => {
    const [result] = await db.query('DELETE FROM program_info WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllprogram_infos,
    getprogram_infoById,
    createprogram_info,
    updateprogram_info,
    deleteprogram_info
};