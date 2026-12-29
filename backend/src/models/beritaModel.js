const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllberitas = async () => {
    const [rows] = await db.query('SELECT * FROM berita ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getberitaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM berita WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createberita = async (data) => {
    const { judul, isi, gambar, urutan, terbit } = data;

    const [result] = await db.query(
        `INSERT INTO berita (judul, isi, gambar, urutan, terbit) 
         VALUES (?, ?, ?, ?, ?)`,
        [judul, isi, gambar, urutan, terbit]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updateberita = async (id, data) => {
    const { judul, isi, gambar, urutan, terbit } = data;

    const [result] = await db.query(
        `UPDATE berita SET 
         judul = ?, isi = ?, gambar = ?, urutan = ?, terbit = ?
         WHERE id = ?`,
        [judul, isi, gambar, urutan, terbit, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deleteberita = async (id) => {
    const [result] = await db.query('DELETE FROM berita WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllberitas,
    getberitaById,
    createberita,
    updateberita,
    deleteberita
};