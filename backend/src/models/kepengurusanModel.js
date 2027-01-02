const db = require('../config/db');

const KOLOM = ['user_id', 'periode_id', 'divisi_id', 'jabatan', 'urutan'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllkepengurusans = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM kepengurusan ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getkepengurusanById = async (id) => {
    const [rows] = await db.query('SELECT * FROM kepengurusan WHERE id = ?', [id]);
    return rows[0];
};

const createkepengurusan = async (data) => {
    const [result] = await db.query('INSERT INTO kepengurusan SET ?', [pilih(data)]);
    return result;
};

const updatekepengurusan = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE kepengurusan SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletekepengurusan = async (id) => {
    const [result] = await db.query('DELETE FROM kepengurusan WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllkepengurusans, getkepengurusanById, createkepengurusan, updatekepengurusan, deletekepengurusan };
