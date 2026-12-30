const db = require('../config/db');

// ==========================================
// FUNGSI 1: Mengambil SEMUA data proyek
// ==========================================
const getAlldokumens = async () => {
    const [rows] = await db.query('SELECT * FROM dokumen ORDER BY created_at DESC');
    return rows;
};

// ==========================================
// FUNGSI 2: Mengambil SATU proyek berdasarkan ID
// ==========================================
const getdokumenById = async (id) => {
    const [rows] = await db.query('SELECT * FROM dokumen WHERE id = ?', [id]);
    return rows[0];
};

// ==========================================
// FUNGSI 3: Menambahkan proyek baru (CREATE)
// ==========================================
const createdokumen = async (data) => {
    const { program_id, template_id, jenis, judul, prompt_ai, isi, file_path, status, dibuat_oleh } = data;

    const [result] = await db.query(
        `INSERT INTO dokumen (program_id, template_id, jenis, judul, prompt_ai, isi, file_path, status, dibuat_oleh) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [program_id, template_id, jenis, judul, prompt_ai, isi, file_path, status, dibuat_oleh]
    );
    return result;
}; 
// ==========================================
// FUNGSI 4: Memperbarui data proyek (UPDATE)
// ==========================================
const updatedokumen = async (id, data) => {
    const { program_id, template_id, jenis, judul, prompt_ai, isi, file_path, status, dibuat_oleh } = data;

    const [result] = await db.query(
        `UPDATE dokumen SET 
         program_id = ?, template_id = ?, jenis = ?, judul = ?, prompt_ai = ?, isi = ?, file_path = ?, status = ?, dibuat_oleh = ? 
         WHERE id = ?`,
        [program_id, template_id, jenis, judul, prompt_ai, isi, file_path, status, dibuat_oleh, id]
    );
    return result;
    
};

// ==========================================
// FUNGSI 5: Menghapus proyek (DELETE)
// ==========================================
const deletedokumen = async (id) => {
    const [result] = await db.query('DELETE FROM dokumen WHERE id = ?', [id]);
    return result;
};

module.exports = {
    getAlldokumens,
    getdokumenById,
    createdokumen,
    updatedokumen,
    deletedokumen
};