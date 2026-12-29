const db = require('../config/db');

// 1. Mencari user berdasarkan name (untuk cek duplikasi / login)
const findByName = async (name) => {
    const [rows] = await db.query('SELECT * FROM users WHERE name = ?', [name]);
    return rows[0];
};

// 2. Mencari user berdasarkan email (untuk cek duplikasi / login)
const findByEmail = async (email) => {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
};

// 3. Mencari user berdasarkan ID (tanpa menampilkan password)
const findById = async (id) => {
    const [rows] = await db.query(
        'SELECT nama, email, kelas, foto, instagram, peran, status, tampil_publik created_at FROM users WHERE id = ?',
        [id]
    );
    return rows[0];
};

// 4. Mendaftarkan user baru (Create / Register)
const createUser = async (data) => {
    const { nama, email, password_hash, kelas, foto, instagram, peran, status, tampil_publik } = data;
    const [result] = await db.query(
        'INSERT INTO users (nama, email, password_hash, kelas, foto, instagram, peran, status, tampil_publik) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [nama, email, password_hash, kelas, foto, instagram, peran, status, tampil_publik]
    );
    return result;
};

const editUser = async (id, data) => {
    const { nama, email, password_hash, kelas, foto, instagram, peran, status, tampil_publik } = data;
    const [result] = await db.query(
        'UPDATE skills SET nama = ?, email = ?, password_hash = ?, kelas = ?, foto = ?, instagram = ?, peran = ?, status = ?, tampil_publik = ? WHERE id = ?',
        [nama, email, password_hash, kelas, foto, instagram, peran, status, tampil_publik, id]
    );
    return result;
};

// 5. Mengambil seluruh data user (Khusus Admin)
const getAllUsers = async () => {
    const [rows] = await db.query(
        'SELECT id, nama, email, password_hash, kelas, foto, instagram, peran, status, tampil_publik created_at FROM users ORDER BY created_at DESC'
    );
    return rows;
};

module.exports = {
    findByName,
    findByEmail,
    findById,
    createUser,
    editUser,
    getAllUsers
};