const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAlltugas_penerimas = async () => {
    const [rows] = await db.query('SELECT * FROM tugas_penerima ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const gettugas_penerimaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM tugas_penerima WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createtugas_penerima = async (data) => {
    const { tugas_id, user_id, status, selesai_at } = data;

    const [result] = await db.query(
        `INSERT INTO tugas_penerima (tugas_id, user_id, status, selesai_at) 
         VALUES (?, ?, ?, ?)`,
        [tugas_id, user_id, status, selesai_at]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatetugas_penerima = async (id, data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `UPDATE tugas_penerima SET 
         tugas_id = ?, user_id = ?, status = ?, selesai_at = ? 
         WHERE id = ?`,
        [tugas_id, user_id, status, selesai_at, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletetugas_penerima = async (id) => {
    const [result] = await db.query('DELETE FROM tugas_penerima WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAlltugas_penerimas,
    gettugas_penerimaById,
    createtugas_penerima,
    updatetugas_penerima,
    deletetugas_penerima
};