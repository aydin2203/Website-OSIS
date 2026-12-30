const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAllpoin_jiwa_entris = async () => {
    const [rows] = await db.query('SELECT * FROM poin_jiwa_entri ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getpoin_jiwa_entriById = async (id) => {
    const [rows] = await db.query('SELECT * FROM poin_jiwa_entri WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createpoin_jiwa_entri = async (data) => {
    const { batch_id, sesi_id, catatan, diinput_oleh } = data;

    const [result] = await db.query(
        `INSERT INTO poin_jiwa_entri (batch_id, sesi_id, catatan, diinput_oleh) 
         VALUES (?, ?, ?, ?)`,
        [batch_id, sesi_id, catatan, diinput_oleh]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatepoin_jiwa_entri = async (id, data) => {
    const { batch_id, sesi_id, catatan, diinput_oleh } = data;

    const [result] = await db.query(
        `UPDATE poin_jiwa_entri SET 
         batch_id = ?, sesi_id = ?, catatan = ?, diinput_oleh = ? 
         WHERE id = ?`,
        [batch_id, sesi_id, catatan, diinput_oleh, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletepoin_jiwa_entri = async (id) => {
    const [result] = await db.query('DELETE FROM poin_jiwa_entri WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAllpoin_jiwa_entris,
    getpoin_jiwa_entriById,
    createpoin_jiwa_entri,
    updatepoin_jiwa_entri,
    deletepoin_jiwa_entri
};