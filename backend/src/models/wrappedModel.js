const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllwrappeds = async () => {
    const [rows] = await db.query('SELECT * FROM wrapped ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getwrappedById = async (id) => {
    const [rows] = await db.query('SELECT * FROM wrapped WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createwrapped = async (data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `INSERT INTO wrapped (nama, deskprisi) 
         VALUES (?, ?)`,
        [nama, deskprisi]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatewrapped = async (id, data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `UPDATE wrapped SET 
         nama = ?, deskprisi = ? 
         WHERE id = ?`,
        [nama, deskprisi, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletewrapped = async (id) => {
    const [result] = await db.query('DELETE FROM wrapped WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllwrappeds,
    getwrappedById,
    createwrapped,
    updatewrapped,
    deletewrapped
};