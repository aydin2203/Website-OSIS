const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllkepengurusans = async () => {
    const [rows] = await db.query('SELECT * FROM kepengurusan ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getkepengurusanById = async (id) => {
    const [rows] = await db.query('SELECT * FROM kepengurusan WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createkepengurusan = async (data) => {
    const { user_id, periode_id, divisi_id, jabatan, urutan } = data;

    const [result] = await db.query(
        `INSERT INTO kepengurusan (user_id, periode_id, divisi_id, jabatan, urutan) 
         VALUES (?, ?, ?, ?, ?)`,
        [user_id, periode_id, divisi_id, jabatan, urutan]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatekepengurusan = async (id, data) => {
    const { user_id, periode_id, divisi_id, jabatan, urutan } = data;

    const [result] = await db.query(
        `UPDATE kepengurusan SET 
         user_id = ?, periode_id = ?, divisi_id = ?, jabatan = ?, urutan = ? 
         WHERE id = ?`,
        [user_id, periode_id, divisi_id, jabatan, urutan, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletekepengurusan = async (id) => {
    const [result] = await db.query('DELETE FROM kepengurusan WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllkepengurusans,
    getkepengurusanById,
    createkepengurusan,
    updatekepengurusan,
    deletekepengurusan
};