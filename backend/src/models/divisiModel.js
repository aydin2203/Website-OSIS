const db = require('../config/db');

const KOLOM = ['nama', 'deskripsi'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAlldivisis = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM divisi ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getdivisiById = async (id) => {
    const [rows] = await db.query('SELECT * FROM divisi WHERE id = ?', [id]);
    return rows[0];
};

const createdivisi = async (data) => {
    const [result] = await db.query('INSERT INTO divisi SET ?', [pilih(data)]);
    return result;
};

const updatedivisi = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE divisi SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletedivisi = async (id) => {
    const [result] = await db.query('DELETE FROM divisi WHERE id = ?', [id]);
    return result;
};

module.exports = { getAlldivisis, getdivisiById, createdivisi, updatedivisi, deletedivisi };
