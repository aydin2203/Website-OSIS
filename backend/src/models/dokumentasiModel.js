const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAlldokumentasis = async () => {
    const [rows] = await db.query('SELECT * FROM dokumentasi ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getdokumentasiById = async (id) => {
    const [rows] = await db.query('SELECT * FROM dokumentasi WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createdokumentasi = async (data) => {
    const { sesi_id, file_path, diunggah_oleh } = data;

    const [result] = await db.query(
        `INSERT INTO dokumentasi (sesi_id, file_path, diunggah_oleh) 
         VALUES (?, ?, ?)`,
        [sesi_id, file_path, diunggah_oleh]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatedokumentasi = async (id, data) => {
    const { sesi_id, file_path, diunggah_oleh } = data;

    const [result] = await db.query(
        `UPDATE dokumentasi SET 
         sesi_id = ?, file_path = ?, diunggah_oleh = ?
         WHERE id = ?`,
        [sesi_id, file_path, diunggah_oleh, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletedokumentasi = async (id) => {
    const [result] = await db.query('DELETE FROM dokumentasi WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAlldokumentasis,
    getdokumentasiById,
    createdokumentasi,
    updatedokumentasi,
    deletedokumentasi
};