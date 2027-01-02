const db = require('../config/db');

const KOLOM = ['sesi_id', 'user_id', 'status', 'metode', 'diverifikasi_oleh'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllabsensi_details = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM absensi_detail ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getabsensi_detailById = async (id) => {
    const [rows] = await db.query('SELECT * FROM absensi_detail WHERE id = ?', [id]);
    return rows[0];
};

const createabsensi_detail = async (data) => {
    const [result] = await db.query('INSERT INTO absensi_detail SET ?', [pilih(data)]);
    return result;
};

const updateabsensi_detail = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE absensi_detail SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deleteabsensi_detail = async (id) => {
    const [result] = await db.query('DELETE FROM absensi_detail WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllabsensi_details, getabsensi_detailById, createabsensi_detail, updateabsensi_detail, deleteabsensi_detail };
