const db = require('../config/db');

const KOLOM = ['penerima_id', 'pesan', 'status'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllmasukan_anggotas = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM masukan_anggota ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getmasukan_anggotaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM masukan_anggota WHERE id = ?', [id]);
    return rows[0];
};

const createmasukan_anggota = async (data) => {
    const [result] = await db.query('INSERT INTO masukan_anggota SET ?', [pilih(data)]);
    return result;
};

const updatemasukan_anggota = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE masukan_anggota SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletemasukan_anggota = async (id) => {
    const [result] = await db.query('DELETE FROM masukan_anggota WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllmasukan_anggotas, getmasukan_anggotaById, createmasukan_anggota, updatemasukan_anggota, deletemasukan_anggota };
