const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllpiket_petugass = async () => {
    const [rows] = await db.query('SELECT * FROM piket_petugas ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getpiket_petugasById = async (id) => {
    const [rows] = await db.query('SELECT * FROM piket_petugas WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createpiket_petugas = async (data) => {
    const { piket_id, user_id } = data;

    const [result] = await db.query(
        `INSERT INTO piket_petugas (piket_id, user_id) 
         VALUES (?, ?)`,
        [piket_id, user_id]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatepiket_petugas = async (id, data) => {
    const { piket_id, user_id } = data;

    const [result] = await db.query(
        `UPDATE piket_petugas SET 
         piket_id = ?, user_id = ? 
         WHERE id = ?`,
        [piket_id, user_id, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletepiket_petugas = async (id) => {
    const [result] = await db.query('DELETE FROM piket_petugas WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllpiket_petugass,
    getpiket_petugasById,
    createpiket_petugas,
    updatepiket_petugas,
    deletepiket_petugas
};