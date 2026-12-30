const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllabsensi_sesis = async () => {
    const [rows] = await db.query('SELECT * FROM absensi_sesi ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getabsensi_sesiById = async (id) => {
    const [rows] = await db.query('SELECT * FROM absensi_sesi WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createabsensi_sesi = async (data) => {
    const { agenda_id, judul, waktu, dibuat_oleh } = data;

    const [result] = await db.query(
        `INSERT INTO absensi_sesi (agenda_id, judul, waktu, dibuat_oleh) 
         VALUES (?, ?)`,
        [agenda_id, judul, waktu, dibuat_oleh]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updateabsensi_sesi = async (id, data) => {
    const { agenda_id, judul, waktu, dibuat_oleh } = data;

    const [result] = await db.query(
        `UPDATE absensi_sesi SET 
         agenda_id  = ?, judul = ?, waktu = ?, dibuat_oleh = ? 
         WHERE id = ?`,
        [agenda_id, judul, waktu, dibuat_oleh, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deleteabsensi_sesi = async (id) => {
    const [result] = await db.query('DELETE FROM absensi_sesi WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllabsensi_sesis,
    getabsensi_sesiById,
    createabsensi_sesi,
    updateabsensi_sesi,
    deleteabsensi_sesi
};