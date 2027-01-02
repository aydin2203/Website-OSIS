const db = require('../config/db');

const KOLOM = ['batch_id', 'sesi_id', 'catatan', 'diinput_oleh'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllpoin_jiwa_entris = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM poin_jiwa_entri ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getpoin_jiwa_entriById = async (id) => {
    const [rows] = await db.query('SELECT * FROM poin_jiwa_entri WHERE id = ?', [id]);
    return rows[0];
};

const createpoin_jiwa_entri = async (data) => {
    const [result] = await db.query('INSERT INTO poin_jiwa_entri SET ?', [pilih(data)]);
    return result;
};

const updatepoin_jiwa_entri = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE poin_jiwa_entri SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletepoin_jiwa_entri = async (id) => {
    const [result] = await db.query('DELETE FROM poin_jiwa_entri WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllpoin_jiwa_entris, getpoin_jiwa_entriById, createpoin_jiwa_entri, updatepoin_jiwa_entri, deletepoin_jiwa_entri };
