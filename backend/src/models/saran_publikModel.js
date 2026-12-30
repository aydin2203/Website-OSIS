const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllsaran_publiks = async () => {
    const [rows] = await db.query('SELECT * FROM saran_publik ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getsaran_publikById = async (id) => {
    const [rows] = await db.query('SELECT * FROM saran_publik WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createsaran_publik = async (data) => {
    const { judul, nama, anonim, pesan, status } = data;

    const [result] = await db.query(
        `INSERT INTO saran_publik (judul, nama, anonim, pesan, status) 
         VALUES (?, ?, ?, ?, ?)`,
        [judul, nama, anonim, pesan, status]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatesaran_publik = async (id, data) => {
    const { judul, nama, anonim, pesan, status } = data;

    const [result] = await db.query(
        `UPDATE saran_publik SET 
         judul = ?, nama = ?, anonim = ?, pesan = ?, status = ?
         WHERE id = ?`,
        [judul, nama, anonim, pesan, status, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletesaran_publik = async (id) => {
    const [result] = await db.query('DELETE FROM saran_publik WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllsaran_publiks,
    getsaran_publikById,
    createsaran_publik,
    updatesaran_publik,
    deletesaran_publik
};