const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllnotifikasis = async () => {
    const [rows] = await db.query('SELECT * FROM notifikasi ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getnotifikasiById = async (id) => {
    const [rows] = await db.query('SELECT * FROM notifikasi WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createnotifikasi = async (data) => {
    const { user_id, judul, pesan, url, dibaca_at } = data;

    const [result] = await db.query(
        `INSERT INTO notifikasi (user_id, judul, pesan, url, dibaca_at) 
         VALUES (?, ?, ?, ?, ?)`,
        [user_id, judul, pesan, url, dibaca_at]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatenotifikasi = async (id, data) => {
    const { user_id, judul, pesan, url, dibaca_at } = data;

    const [result] = await db.query(
        `UPDATE notifikasi SET 
         user_id = ?, judul = ?, pesan = ?, url = ?, dibaca_at = ? 
         WHERE id = ?`,
        [user_id, judul, pesan, url, dibaca_at, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletenotifikasi = async (id) => {
    const [result] = await db.query('DELETE FROM notifikasi WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllnotifikasis,
    getnotifikasiById,
    createnotifikasi,
    updatenotifikasi,
    deletenotifikasi
};