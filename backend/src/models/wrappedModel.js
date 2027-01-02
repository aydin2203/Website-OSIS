const db = require('../config/db');

const KOLOM = ['bulan', 'judul', 'ringkasan', 'terbit'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllwrappeds = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM wrapped ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getwrappedById = async (id) => {
    const [rows] = await db.query('SELECT * FROM wrapped WHERE id = ?', [id]);
    return rows[0];
};

const createwrapped = async (data) => {
    const [result] = await db.query('INSERT INTO wrapped SET ?', [pilih(data)]);
    return result;
};

const updatewrapped = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE wrapped SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletewrapped = async (id) => {
    const [result] = await db.query('DELETE FROM wrapped WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllwrappeds, getwrappedById, createwrapped, updatewrapped, deletewrapped };
