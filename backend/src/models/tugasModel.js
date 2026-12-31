const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAlltugass = async () => {
    const [rows] = await db.query('SELECT * FROM tugas ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const gettugasById = async (id) => {
    const [rows] = await db.query('SELECT * FROM tugas WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createtugas = async (data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `INSERT INTO tugas (nama, deskprisi) 
         VALUES (?, ?)`,
        [nama, deskprisi]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatetugas = async (id, data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `UPDATE tugas SET 
         nama = ?, deskprisi = ? 
         WHERE id = ?`,
        [nama, deskprisi, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletetugas = async (id) => {
    const [result] = await db.query('DELETE FROM tugas WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAlltugass,
    gettugasById,
    createtugas,
    updatetugas,
    deletetugas
};