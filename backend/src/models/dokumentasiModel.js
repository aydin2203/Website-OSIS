const db = require('../config/db');

const KOLOM = ['sesi_id', 'file_path', 'diunggah_oleh'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAlldokumentasis = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM dokumentasi ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getdokumentasiById = async (id) => {
    const [rows] = await db.query('SELECT * FROM dokumentasi WHERE id = ?', [id]);
    return rows[0];
};

const createdokumentasi = async (data) => {
    const [result] = await db.query('INSERT INTO dokumentasi SET ?', [pilih(data)]);
    return result;
};

const updatedokumentasi = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE dokumentasi SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletedokumentasi = async (id) => {
    const [result] = await db.query('DELETE FROM dokumentasi WHERE id = ?', [id]);
    return result;
};

module.exports = { getAlldokumentasis, getdokumentasiById, createdokumentasi, updatedokumentasi, deletedokumentasi };
