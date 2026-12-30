const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllpengaturan_situss = async () => {
    const [rows] = await db.query('SELECT * FROM pengaturan_situs ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getpengaturan_situsById = async (id) => {
    const [rows] = await db.query('SELECT * FROM pengaturan_situs WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createpengaturan_situs = async (data) => {
    const { bagian, kunci, nilai, urutan } = data;

    const [result] = await db.query(
        `INSERT INTO pengaturan_situs (bagian, kunci, nilai, urutan) 
         VALUES (?, ?, ?, ?)`,
        [bagian, kunci, nilai, urutan]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatepengaturan_situs = async (id, data) => {
    const { bagian, kunci, nilai, urutan } = data;

    const [result] = await db.query(
        `UPDATE pengaturan_situs SET 
         bagian = ?, kunci = ?, nilai = ?, urutan = ? 
         WHERE id = ?`,
        [bagian, kunci, nilai, urutan, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletepengaturan_situs = async (id) => {
    const [result] = await db.query('DELETE FROM pengaturan_situs WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllpengaturan_situss,
    getpengaturan_situsById,
    createpengaturan_situs,
    updatepengaturan_situs,
    deletepengaturan_situs
};