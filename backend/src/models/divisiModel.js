const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAlldivisis = async () => {
    const [rows] = await db.query('SELECT * FROM divisi ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getdivisiById = async (id) => {
    const [rows] = await db.query('SELECT * FROM divisi WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createdivisi = async (data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `INSERT INTO divisi (nama, deskprisi) 
         VALUES (?, ?)`,
        [nama, deskprisi]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatedivisi = async (id, data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `UPDATE divisi SET 
         nama = ?, deskprisi = ? 
         WHERE id = ?`,
        [nama, deskprisi, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletedivisi = async (id) => {
    const [result] = await db.query('DELETE FROM divisi WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAlldivisis,
    getdivisiById,
    createdivisi,
    updatedivisi,
    deletedivisi
};