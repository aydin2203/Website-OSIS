const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllperiodes = async () => {
    const [rows] = await db.query('SELECT * FROM periode ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getperiodeById = async (id) => {
    const [rows] = await db.query('SELECT * FROM periode WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createperiode = async (data) => {
    const { nama, tgl_mulai, tgl_selesai, aktif } = data;

    const [result] = await db.query(
        `INSERT INTO periode (nama, tgl_mulai, tgl_selesai, aktif) 
         VALUES (?, ?, ?, ?)`,
        [nama, tgl_mulai, tgl_selesai, aktif]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updateperiode = async (id, data) => {
    const { nama, tgl_mulai, tgl_selesai, aktif } = data;

    const [result] = await db.query(
        `UPDATE periode SET 
         nama = ?, tgl_mulai = ?, tgl_selesai = ?, aktif = ? 
         WHERE id = ?`,
        [nama, tgl_mulai, tgl_selesai, aktif, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deleteperiode = async (id) => {
    const [result] = await db.query('DELETE FROM periode WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllperiodes,
    getperiodeById,
    createperiode,
    updateperiode,
    deleteperiode
};