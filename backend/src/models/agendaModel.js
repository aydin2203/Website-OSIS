const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllagendas = async () => {
    const [rows] = await db.query('SELECT * FROM agenda ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getagendaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM agenda WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createagenda = async (data) => {
    const { periode_id, program_id, judul, jenis, fase, mulai_at, selesai_at, lokasi, publik } = data;

    const [result] = await db.query(
        `INSERT INTO agenda (periode_id, program_id, judul, jenis, fase, mulai_at, selesai_at, lokasi, publik) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [periode_id, program_id, judul, jenis, fase, mulai_at, selesai_at, lokasi, publik]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updateagenda = async (id, data) => {
    const { periode_id, program_id, judul, jenis, fase, mulai_at, selesai_at, lokasi, publik } = data;

    const [result] = await db.query(
        `UPDATE agenda SET 
         periode_id = ?, program_id = ?, judul = ?, jenis = ?, fase = ?, mulai_at = ?, selesai_at, lokasi, publik 
         WHERE id = ?`,
        [periode_id, program_id, judul, jenis, fase, mulai_at, selesai_at, lokasi, publik, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deleteagenda = async (id) => {
    const [result] = await db.query('DELETE FROM agenda WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllagendas,
    getagendaById,
    createagenda,
    updateagenda,
    deleteagenda
};