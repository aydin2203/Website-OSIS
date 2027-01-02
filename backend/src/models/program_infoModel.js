const db = require('../config/db');

const KOLOM = ['program_id', 'tipe', 'judul', 'isi', 'urutan'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAllprogram_infos = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM program_info ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const getprogram_infoById = async (id) => {
    const [rows] = await db.query('SELECT * FROM program_info WHERE id = ?', [id]);
    return rows[0];
};

const createprogram_info = async (data) => {
    const [result] = await db.query('INSERT INTO program_info SET ?', [pilih(data)]);
    return result;
};

const updateprogram_info = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE program_info SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deleteprogram_info = async (id) => {
    const [result] = await db.query('DELETE FROM program_info WHERE id = ?', [id]);
    return result;
};

module.exports = { getAllprogram_infos, getprogram_infoById, createprogram_info, updateprogram_info, deleteprogram_info };
