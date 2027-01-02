const db = require('../config/db');

const KOLOM = ['bagian', 'kunci', 'nilai', 'urutan'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllpengaturan_situss = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM pengaturan_situs ${where} ORDER BY id DESC`, Object.values(filter));
    return rows;
};

const getpengaturan_situsById = async (id) => {
    const [rows] = await db.query('SELECT * FROM pengaturan_situs WHERE id = ?', [id]);
    return rows[0];
};

const createpengaturan_situs = async (data) => {
    const [result] = await db.query('INSERT INTO pengaturan_situs SET ?', [pilih(data)]);
    return result;
};

const updatepengaturan_situs = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE pengaturan_situs SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletepengaturan_situs = async (id) => {
    const [result] = await db.query('DELETE FROM pengaturan_situs WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllpengaturan_situss, getpengaturan_situsById, createpengaturan_situs, updatepengaturan_situs, deletepengaturan_situs };
