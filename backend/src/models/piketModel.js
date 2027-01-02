const db = require('../config/db');

const KOLOM = ['tanggal', 'jam_mulai', 'jam_selesai'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllpikets = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM piket ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getpiketById = async (id) => {
    const [rows] = await db.query('SELECT * FROM piket WHERE id = ?', [id]);
    return rows[0];
};

const createpiket = async (data) => {
    const [result] = await db.query('INSERT INTO piket SET ?', [pilih(data)]);
    return result;
};

const updatepiket = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE piket SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletepiket = async (id) => {
    const [result] = await db.query('DELETE FROM piket WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllpikets, getpiketById, createpiket, updatepiket, deletepiket };
