const db = require('../config/db');

const KOLOM = ['judul', 'isi', 'gambar', 'urutan', 'terbit'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllberitas = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM berita ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getberitaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM berita WHERE id = ?', [id]);
    return rows[0];
};

const createberita = async (data) => {
    const [result] = await db.query('INSERT INTO berita SET ?', [pilih(data)]);
    return result;
};

const updateberita = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE berita SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deleteberita = async (id) => {
    const [result] = await db.query('DELETE FROM berita WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllberitas, getberitaById, createberita, updateberita, deleteberita };
