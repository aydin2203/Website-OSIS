const db = require('../config/db');

const KOLOM = ['periode_id', 'nama', 'deskripsi', 'status', 'progres'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllprogram_kerjas = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM program_kerja ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getprogram_kerjaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM program_kerja WHERE id = ?', [id]);
    return rows[0];
};

const createprogram_kerja = async (data) => {
    const [result] = await db.query('INSERT INTO program_kerja SET ?', [pilih(data)]);
    return result;
};

const updateprogram_kerja = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE program_kerja SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deleteprogram_kerja = async (id) => {
    const [result] = await db.query('DELETE FROM program_kerja WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllprogram_kerjas, getprogram_kerjaById, createprogram_kerja, updateprogram_kerja, deleteprogram_kerja };
