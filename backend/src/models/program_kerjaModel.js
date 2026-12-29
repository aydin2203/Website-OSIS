const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllprogram_kerjas = async () => {
    const [rows] = await db.query('SELECT * FROM program_kerja ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getprogram_kerjaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM program_kerja WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createprogram_kerja = async (data) => {
    const { periode_id, nama, deskprisi, status, progres } = data;

    const [result] = await db.query(
        `INSERT INTO program_kerja (periode_id, nama, deskprisi, status, progres) 
         VALUES (?, ?, ?, ?, ?)`,
        [periode_id, nama, deskprisi, status, progres]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updateprogram_kerja = async (id, data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `UPDATE program_kerja SET 
         periode_id = ?, nama = ?, deskprisi = ?, status = ?, progres = ? 
         WHERE id = ?`,
        [periode_id, nama, deskprisi, status, progres, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deleteprogram_kerja = async (id) => {
    const [result] = await db.query('DELETE FROM program_kerja WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllprogram_kerjas,
    getprogram_kerjaById,
    createprogram_kerja,
    updateprogram_kerja,
    deleteprogram_kerja
};