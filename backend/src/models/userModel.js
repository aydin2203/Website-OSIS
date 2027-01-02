const db = require('../config/db');

// Kolom yang aman dikirim ke client (tanpa password_hash)
const AMAN = 'id, nama, email, kelas, foto, instagram, peran, status, tampil_publik, created_at';
const KOLOM = ['nama', 'email', 'password_hash', 'kelas', 'foto', 'instagram', 'peran', 'status', 'tampil_publik'];

const pilih = (data = {}) => Object.fromEntries(
    KOLOM.filter((k) => data[k] !== undefined).map((k) => [k, data[k]])
);

const findByName = async (nama) => {
    const [rows] = await db.query('SELECT * FROM users WHERE nama = ?', [nama]);
    return rows[0];
};

const findByEmail = async (email) => {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
};

const findById = async (id) => {
    const [rows] = await db.query(`SELECT ${AMAN} FROM users WHERE id = ?`, [id]);
    return rows[0];
};

const createUser = async (data) => {
    const [result] = await db.query('INSERT INTO users SET ?', [pilih(data)]);
    return result;
};

const editUser = async (id, data) => {
    const isi = pilih(data);
    if (!Object.keys(isi).length) return { affectedRows: 0, kosong: true };
    const [result] = await db.query('UPDATE users SET ? WHERE id = ?', [isi, id]);
    return result;
};

const deleteUser = async (id) => {
    const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);
    return result;
};

const getAllUsers = async () => {
    const [rows] = await db.query(`SELECT ${AMAN} FROM users ORDER BY created_at DESC`);
    return rows;
};

module.exports = { findByName, findByEmail, findById, createUser, editUser, deleteUser, getAllUsers };
