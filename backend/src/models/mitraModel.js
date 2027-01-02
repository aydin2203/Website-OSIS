const db = require('../config/db');

const KOLOM = ['nama', 'logo_path', 'url', 'urutan'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllmitras = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM mitra ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getmitraById = async (id) => {
    const [rows] = await db.query('SELECT * FROM mitra WHERE id = ?', [id]);
    return rows[0];
};

const createmitra = async (data) => {
    const [result] = await db.query('INSERT INTO mitra SET ?', [pilih(data)]);
    return result;
};

const updatemitra = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE mitra SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletemitra = async (id) => {
    const [result] = await db.query('DELETE FROM mitra WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllmitras, getmitraById, createmitra, updatemitra, deletemitra };
