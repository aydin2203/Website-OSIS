const db = require('../config/db');

const KOLOM = ['kode', 'status', 'diekspor_oleh', 'diekspor_at', 'file_path'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllpoin_jiwa_batchs = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM poin_jiwa_batch ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getpoin_jiwa_batchById = async (id) => {
    const [rows] = await db.query('SELECT * FROM poin_jiwa_batch WHERE id = ?', [id]);
    return rows[0];
};

const createpoin_jiwa_batch = async (data) => {
    const [result] = await db.query('INSERT INTO poin_jiwa_batch SET ?', [pilih(data)]);
    return result;
};

const updatepoin_jiwa_batch = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE poin_jiwa_batch SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletepoin_jiwa_batch = async (id) => {
    const [result] = await db.query('DELETE FROM poin_jiwa_batch WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllpoin_jiwa_batchs, getpoin_jiwa_batchById, createpoin_jiwa_batch, updatepoin_jiwa_batch, deletepoin_jiwa_batch };
