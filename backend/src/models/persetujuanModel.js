const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllpersetujans = async () => {
    const [rows] = await db.query('SELECT * FROM persetujan ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getpersetujanById = async (id) => {
    const [rows] = await db.query('SELECT * FROM persetujan WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createpersetujan = async (data) => {
    const { dokumen_id, pembina_id, tanggal_at, keputusan, catatan, diputuskan_at } = data;

    const [result] = await db.query(
        `INSERT INTO persetujan (dokumen_id, pembina_id, tanggal_at, keputusan, catatan, diputuskan_at) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [dokumen_id, pembina_id, tanggal_at, keputusan, catatan, diputuskan_at]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatepersetujan = async (id, data) => {
    const { dokumen_id, pembina_id, tanggal_at, keputusan, catatan, diputuskan_at } = data;

    const [result] = await db.query(
        `UPDATE persetujan SET 
         dokumen_id = ?, pembina_id = ?, tanggal_at = ?, keputusan = ?, catatan = ?, diputuskan_at = ? 
         WHERE id = ?`,
        [dokumen_id, pembina_id, tanggal_at, keputusan, catatan, diputuskan_at, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletepersetujan = async (id) => {
    const [result] = await db.query('DELETE FROM persetujan WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllpersetujans,
    getpersetujanById,
    createpersetujan,
    updatepersetujan,
    deletepersetujan
};