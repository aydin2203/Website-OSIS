const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllpoin_jiwa_batchs = async () => {
    const [rows] = await db.query('SELECT * FROM poin_jiwa_batch ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getpoin_jiwa_batchById = async (id) => {
    const [rows] = await db.query('SELECT * FROM poin_jiwa_batch WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createpoin_jiwa_batch = async (data) => {
    const { kode, status, diekspor_oleh, diekspor_at, file_path, penanda_aktif } = data;

    const [result] = await db.query(
        `INSERT INTO poin_jiwa_batch (kode, status, diekspor_oleh, diekspor_at, file_path, penanda_aktif) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [kode, status, diekspor_oleh, diekspor_at, file_path, penanda_aktif]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatepoin_jiwa_batch = async (id, data) => {
    const { kode, status, diekspor_oleh, diekspor_at, file_path, penanda_aktif } = data;

    const [result] = await db.query(
        `UPDATE poin_jiwa_batch SET 
         kode = ?, status = ?, diekspor_oleh = ?, diekspor_at = ?, file_path = ?, penanda_aktif = ? 
         WHERE id = ?`,
        [kode, status, diekspor_oleh, diekspor_at, file_path, penanda_aktif, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletepoin_jiwa_batch = async (id) => {
    const [result] = await db.query('DELETE FROM poin_jiwa_batch WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllpoin_jiwa_batchs,
    getpoin_jiwa_batchById,
    createpoin_jiwa_batch,
    updatepoin_jiwa_batch,
    deletepoin_jiwa_batch
};