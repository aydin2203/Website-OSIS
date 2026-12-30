const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAlladmin_trials = async () => {
    const [rows] = await db.query('SELECT * FROM admin_trial ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getadmin_trialById = async (id) => {
    const [rows] = await db.query('SELECT * FROM admin_trial WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createadmin_trial = async (data) => {
    const { user_id, program_id, mulai_at, berakhir_at, diberihkan_oleh } = data;

    const [result] = await db.query(
        `INSERT INTO admin_trial (user_id, program_id, mulai_at, berakhir_at, diberihkan_oleh) 
         VALUES (?, ?, ?, ?, ?)`,
        [user_id, program_id, mulai_at, berakhir_at, diberihkan_oleh]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updateadmin_trial = async (id, data) => {
    const { user_id, program_id, mulai_at, berakhir_at, diberihkan_oleh } = data;

    const [result] = await db.query(
        `UPDATE admin_trial SET 
         user_id = ?, program_id = ?, mulai_at = ?, berakhir_at = ?, diberihkan_oleh = ? 
         WHERE id = ?`,
        [user_id, program_id, mulai_at, berakhir_at, diberihkan_oleh, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deleteadmin_trial = async (id) => {
    const [result] = await db.query('DELETE FROM admin_trial WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAlladmin_trials,
    getadmin_trialById,
    createadmin_trial,
    updateadmin_trial,
    deleteadmin_trial
};