const db = require('../config/db');

const KOLOM = ['program_id', 'template_id', 'jenis', 'judul', 'prompt_ai', 'isi', 'file_path', 'status', 'dibuat_oleh'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAlldokumens = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM dokumen ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getdokumenById = async (id) => {
    const [rows] = await db.query('SELECT * FROM dokumen WHERE id = ?', [id]);
    return rows[0];
};

const createdokumen = async (data) => {
    const [result] = await db.query('INSERT INTO dokumen SET ?', [pilih(data)]);
    return result;
};

const updatedokumen = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE dokumen SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletedokumen = async (id) => {
    const [result] = await db.query('DELETE FROM dokumen WHERE id = ?', [id]);
    return result;
};

module.exports = { getAlldokumens, getdokumenById, createdokumen, updatedokumen, deletedokumen };
