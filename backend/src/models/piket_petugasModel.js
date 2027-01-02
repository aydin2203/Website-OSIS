const db = require('../config/db');

const KOLOM = ['piket_id', 'user_id'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllpiket_petugass = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM piket_petugas ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getpiket_petugasById = async (id) => {
    const [rows] = await db.query('SELECT * FROM piket_petugas WHERE id = ?', [id]);
    return rows[0];
};

const createpiket_petugas = async (data) => {
    const [result] = await db.query('INSERT INTO piket_petugas SET ?', [pilih(data)]);
    return result;
};

const updatepiket_petugas = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE piket_petugas SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletepiket_petugas = async (id) => {
    const [result] = await db.query('DELETE FROM piket_petugas WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllpiket_petugass, getpiket_petugasById, createpiket_petugas, updatepiket_petugas, deletepiket_petugas };
