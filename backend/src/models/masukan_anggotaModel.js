const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllmasukan_anggotas = async () => {
    const [rows] = await db.query('SELECT * FROM masukan_anggota ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getmasukan_anggotaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM masukan_anggota WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createmasukan_anggota = async (data) => {
    const { penerima_id, pesan, status } = data;

    const [result] = await db.query(
        `INSERT INTO masukan_anggota (penerima_id, pesan, status) 
         VALUES (?, ?, ?)`,
        [penerima_id, pesan, status]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatemasukan_anggota = async (id, data) => {
    const { penerima_id, pesan, status } = data;

    const [result] = await db.query(
        `UPDATE masukan_anggota SET 
         penerima_id = ?, pesan = ?, status = ? 
         WHERE id = ?`,
        [penerima_id, pesan, status, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletemasukan_anggota = async (id) => {
    const [result] = await db.query('DELETE FROM masukan_anggota WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllmasukan_anggotas,
    getmasukan_anggotaById,
    createmasukan_anggota,
    updatemasukan_anggota,
    deletemasukan_anggota
};