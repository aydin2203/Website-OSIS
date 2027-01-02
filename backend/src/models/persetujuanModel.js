const db = require('../config/db');

const KOLOM = ['dokumen_id', 'pembina_id', 'tenggat_at', 'keputusan', 'catatan', 'diputuskan_at'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllpersetujuans = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM persetujuan ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getpersetujuanById = async (id) => {
    const [rows] = await db.query('SELECT * FROM persetujuan WHERE id = ?', [id]);
    return rows[0];
};

const createpersetujuan = async (data) => {
    const [result] = await db.query('INSERT INTO persetujuan SET ?', [pilih(data)]);
    return result;
};

const updatepersetujuan = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE persetujuan SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletepersetujuan = async (id) => {
    const [result] = await db.query('DELETE FROM persetujuan WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllpersetujuans, getpersetujuanById, createpersetujuan, updatepersetujuan, deletepersetujuan };
