const db = require('../config/db');

const KOLOM = ['judul', 'nama_instansi', 'kontak', 'jenis', 'pesan', 'status'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllkerja_samas = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM kerja_sama ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getkerja_samaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM kerja_sama WHERE id = ?', [id]);
    return rows[0];
};

const createkerja_sama = async (data) => {
    const [result] = await db.query('INSERT INTO kerja_sama SET ?', [pilih(data)]);
    return result;
};

const updatekerja_sama = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE kerja_sama SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletekerja_sama = async (id) => {
    const [result] = await db.query('DELETE FROM kerja_sama WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllkerja_samas, getkerja_samaById, createkerja_sama, updatekerja_sama, deletekerja_sama };
