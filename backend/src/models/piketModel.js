const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllpikets = async () => {
    const [rows] = await db.query('SELECT * FROM piket ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getpiketById = async (id) => {
    const [rows] = await db.query('SELECT * FROM piket WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createpiket = async (data) => {
    const { tanggal, jam_mulai, jam_selesai } = data;

    const [result] = await db.query(
        `INSERT INTO piket (tanggal, jam_mulai, jam_selesai) 
         VALUES (?, ?, ?)`,
        [tanggal, jam_mulai, jam_selesai]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatepiket = async (id, data) => {
    const { tanggal, jam_mulai, jam_selesai } = data;

    const [result] = await db.query(
        `UPDATE piket SET 
         tanggal = ?, jam_mulai = ?, jam_selesai = ? 
         WHERE id = ?`,
        [tanggal, jam_mulai, jam_selesai, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletepiket = async (id) => {
    const [result] = await db.query('DELETE FROM piket WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllpikets,
    getpiketById,
    createpiket,
    updatepiket,
    deletepiket
};