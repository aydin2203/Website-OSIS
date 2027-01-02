const db = require('../config/db');

const KOLOM = ['nama', 'tgl_mulai', 'tgl_selesai', 'aktif'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllperiodes = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM periode ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getperiodeById = async (id) => {
    const [rows] = await db.query('SELECT * FROM periode WHERE id = ?', [id]);
    return rows[0];
};

const createperiode = async (data) => {
    const [result] = await db.query('INSERT INTO periode SET ?', [pilih(data)]);
    return result;
};

const updateperiode = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE periode SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deleteperiode = async (id) => {
    const [result] = await db.query('DELETE FROM periode WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllperiodes, getperiodeById, createperiode, updateperiode, deleteperiode };
