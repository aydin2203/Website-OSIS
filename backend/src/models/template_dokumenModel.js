const db = require('../config/db');

const KOLOM = ['jenis', 'nama', 'file_path', 'diunggah_oleh'];

// Hanya kolom yang dikenal dan dikirim yang disimpan
const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const getAlltemplate_dokumens = async (filter = {}) => {
    const kunci = Object.keys(filter);
    const where = kunci.length ? 'WHERE ' + kunci.map((k) => `${k} = ?`).join(' AND ') : '';
    const [rows] = await db.query(`SELECT * FROM template_dokumen ${where} ORDER BY created_at DESC, id DESC`, Object.values(filter));
    return rows;
};

const gettemplate_dokumenById = async (id) => {
    const [rows] = await db.query('SELECT * FROM template_dokumen WHERE id = ?', [id]);
    return rows[0];
};

const createtemplate_dokumen = async (data) => {
    const [result] = await db.query('INSERT INTO template_dokumen SET ?', [pilih(data)]);
    return result;
};

const updatetemplate_dokumen = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE template_dokumen SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deletetemplate_dokumen = async (id) => {
    const [result] = await db.query('DELETE FROM template_dokumen WHERE id = ?', [id]);
    return result;
};

module.exports = { getAlltemplate_dokumens, gettemplate_dokumenById, createtemplate_dokumen, updatetemplate_dokumen, deletetemplate_dokumen };
