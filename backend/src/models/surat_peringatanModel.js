const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllsurat_peringatans = async () => {
    const [rows] = await db.query('SELECT * FROM surat_peringatan ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getsurat_peringatanById = async (id) => {
    const [rows] = await db.query('SELECT * FROM surat_peringatan WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createsurat_peringatan = async (data) => {
    const { dokumen_id, user_id, tingkat, alasan, tgl_kejadian } = data;

    const [result] = await db.query(
        `INSERT INTO surat_peringatan (dokumen_id, user_id, tingkat, alasan, tgl_kejadian) 
         VALUES (?, ?, ?, ?, ?)`,
        [dokumen_id, user_id, tingkat, alasan, tgl_kejadian]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatesurat_peringatan = async (id, data) => {
    const { dokumen_id, user_id, tingkat, alasan, tgl_kejadian } = data;

    const [result] = await db.query(
        `UPDATE surat_peringatan SET 
         dokumen_id = ?, user_id = ?, tingkat = ?, alasan = ?, tgl_kejadian = ? 
         WHERE id = ?`,
        [dokumen_id, user_id, tingkat, alasan, tgl_kejadian, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletesurat_peringatan = async (id) => {
    const [result] = await db.query('DELETE FROM surat_peringatan WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllsurat_peringatans,
    getsurat_peringatanById,
    createsurat_peringatan,
    updatesurat_peringatan,
    deletesurat_peringatan
};