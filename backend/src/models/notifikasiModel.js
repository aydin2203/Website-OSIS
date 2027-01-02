const db = require('../config/db');

const KOLOM = ['user_id', 'judul', 'pesan', 'url', 'dibaca_at'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllnotifikasis = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM notifikasi ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getnotifikasiById = async (id) => {
    const [rows] = await db.query('SELECT * FROM notifikasi WHERE id = ?', [id]);
    return rows[0];
};

const createnotifikasi = async (data) => {
    const [result] = await db.query('INSERT INTO notifikasi SET ?', [pilih(data)]);
    return result;
};

const updatenotifikasi = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE notifikasi SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletenotifikasi = async (id) => {
    const [result] = await db.query('DELETE FROM notifikasi WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllnotifikasis, getnotifikasiById, createnotifikasi, updatenotifikasi, deletenotifikasi };
