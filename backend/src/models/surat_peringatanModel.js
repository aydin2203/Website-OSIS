const db = require('../config/db');

const KOLOM = ['dokumen_id', 'user_id', 'tingkat', 'alasan', 'tgl_kejadian'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllsurat_peringatans = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM surat_peringatan ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getsurat_peringatanById = async (id) => {
    const [rows] = await db.query('SELECT * FROM surat_peringatan WHERE id = ?', [id]);
    return rows[0];
};

const createsurat_peringatan = async (data) => {
    const [result] = await db.query('INSERT INTO surat_peringatan SET ?', [pilih(data)]);
    return result;
};

const updatesurat_peringatan = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE surat_peringatan SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletesurat_peringatan = async (id) => {
    const [result] = await db.query('DELETE FROM surat_peringatan WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllsurat_peringatans, getsurat_peringatanById, createsurat_peringatan, updatesurat_peringatan, deletesurat_peringatan };
