const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllabsensi_details = async () => {
    const [rows] = await db.query('SELECT * FROM absensi_detail ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getabsensi_detailById = async (id) => {
    const [rows] = await db.query('SELECT * FROM absensi_detail WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createabsensi_detail = async (data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `INSERT INTO absensi_detail (nama, deskprisi) 
         VALUES (?, ?)`,
        [nama, deskprisi]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updateabsensi_detail = async (id, data) => {
    const { nama, deskprisi } = data;

    const [result] = await db.query(
        `UPDATE absensi_detail SET 
         nama = ?, deskprisi = ? 
         WHERE id = ?`,
        [nama, deskprisi, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deleteabsensi_detail = async (id) => {
    const [result] = await db.query('DELETE FROM absensi_detail WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllabsensi_details,
    getabsensi_detailById,
    createabsensi_detail,
    updateabsensi_detail,
    deleteabsensi_detail
};