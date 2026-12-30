const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllmitras = async () => {
    const [rows] = await db.query('SELECT * FROM mitra ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getmitraById = async (id) => {
    const [rows] = await db.query('SELECT * FROM mitra WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createmitra = async (data) => {
    const { nama, logo_path, url, urutan } = data;

    const [result] = await db.query(
        `INSERT INTO mitra (nama, logo_path, url, urutan) 
         VALUES (?, ?, ?, ?)`,
        [nama, logo_path, url, urutan]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatemitra = async (id, data) => {
    const { nama, logo_path, url, urutan } = data;

    const [result] = await db.query(
        `UPDATE mitra SET 
         nama = ?, logo_path = ?, url = ?, urutan = ? 
         WHERE id = ?`,
        [nama, logo_path, url, urutan, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletemitra = async (id) => {
    const [result] = await db.query('DELETE FROM mitra WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllmitras,
    getmitraById,
    createmitra,
    updatemitra,
    deletemitra
};