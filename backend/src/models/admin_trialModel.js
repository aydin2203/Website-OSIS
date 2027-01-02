const db = require('../config/db');

const KOLOM = ['user_id', 'program_id', 'mulai_at', 'berakhir_at', 'diberikan_oleh'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAlladmin_trials = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM admin_trial ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getadmin_trialById = async (id) => {
    const [rows] = await db.query('SELECT * FROM admin_trial WHERE id = ?', [id]);
    return rows[0];
};

const createadmin_trial = async (data) => {
    const [result] = await db.query('INSERT INTO admin_trial SET ?', [pilih(data)]);
    return result;
};

const updateadmin_trial = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE admin_trial SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deleteadmin_trial = async (id) => {
    const [result] = await db.query('DELETE FROM admin_trial WHERE id = ?', [id]);
    return result;
};

module.exports = { getAlladmin_trials, getadmin_trialById, createadmin_trial, updateadmin_trial, deleteadmin_trial };
