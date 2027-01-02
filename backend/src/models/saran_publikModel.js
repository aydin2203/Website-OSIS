const db = require('../config/db');

const KOLOM = ['judul', 'nama', 'anonim', 'pesan', 'status'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllsaran_publiks = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM saran_publik ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getsaran_publikById = async (id) => {
    const [rows] = await db.query('SELECT * FROM saran_publik WHERE id = ?', [id]);
    return rows[0];
};

const createsaran_publik = async (data) => {
    const [result] = await db.query('INSERT INTO saran_publik SET ?', [pilih(data)]);
    return result;
};

const updatesaran_publik = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE saran_publik SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletesaran_publik = async (id) => {
    const [result] = await db.query('DELETE FROM saran_publik WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllsaran_publiks, getsaran_publikById, createsaran_publik, updatesaran_publik, deletesaran_publik };
