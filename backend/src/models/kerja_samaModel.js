const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllkerja_samas = async () => {
    const [rows] = await db.query('SELECT * FROM kerja_sama ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getkerja_samaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM kerja_sama WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createkerja_sama = async (data) => {
    const { judul, nama_instansi, kontak, jenis, pesan, status } = data;

    const [result] = await db.query(
        `INSERT INTO kerja_sama (judul, nama_instansi, kontak, jenis, pesan, status) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [judul, nama_instansi, kontak, jenis, pesan, status]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatekerja_sama = async (id, data) => {
    const { judul, nama_instansi, kontak, jenis, pesan, status } = data;

    const [result] = await db.query(
        `UPDATE kerja_sama SET 
         judul = ?, nama_instansi = ?, kontak = ?, jenis = ?, pesan = ?, status = ? 
         WHERE id = ?`,
        [judul, nama_instansi, kontak, jenis, pesan, status, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletekerja_sama = async (id) => {
    const [result] = await db.query('DELETE FROM kerja_sama WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllkerja_samas,
    getkerja_samaById,
    createkerja_sama,
    updatekerja_sama,
    deletekerja_sama
};