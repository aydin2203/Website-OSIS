const db = require('../config/db');

const KOLOM = ['periode_id', 'program_id', 'judul', 'jenis', 'fase', 'mulai_at', 'selesai_at', 'lokasi', 'publik'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllagendas = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM agenda ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getagendaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM agenda WHERE id = ?', [id]);
    return rows[0];
};

const createagenda = async (data) => {
    const [result] = await db.query('INSERT INTO agenda SET ?', [pilih(data)]);
    return result;
};

const updateagenda = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE agenda SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deleteagenda = async (id) => {
    const [result] = await db.query('DELETE FROM agenda WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllagendas, getagendaById, createagenda, updateagenda, deleteagenda };
