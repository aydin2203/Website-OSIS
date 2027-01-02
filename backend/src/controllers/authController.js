const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const kirim = (res, status, message, extra = {}) =>
    res.status(status).json({ success: status < 400, message, ...extra });

const gagal = (res, error) => {
    console.error('Error auth:', error.message);
    if (error.code === 'ER_DUP_ENTRY') return kirim(res, 409, 'Email sudah terdaftar!');
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return kirim(res, 409, 'Akun masih punya data terkait. Ubah statusnya menjadi nonaktif.');
    }
    return kirim(res, 500, 'Terjadi kesalahan pada server.');
};

// Register: akun baru selalu anggota dan menunggu persetujuan admin
const register = async (req, res) => {
    try {
        const { nama, email, kelas, instagram } = req.body || {};
        const password = req.body?.password || req.body?.password_hash;

        if (!nama || !email || !password) return kirim(res, 400, 'Nama, email, dan password wajib diisi!');
        if (String(password).length < 8) return kirim(res, 400, 'Password minimal 8 karakter!');
        if (await userModel.findByName(nama)) return kirim(res, 400, 'Nama sudah digunakan!');
        if (await userModel.findByEmail(email)) return kirim(res, 400, 'Email sudah terdaftar!');

        const password_hash = await bcrypt.hash(String(password), 10);
        const result = await userModel.createUser({
            nama, email, password_hash, kelas, instagram,
            peran: 'anggota', status: 'menunggu', tampil_publik: false
        });

        kirim(res, 201, 'Registrasi berhasil, tunggu persetujuan admin.', { data: { id: result.insertId, nama, email } });
    } catch (error) {
        gagal(res, error);
    }
};

// Login: "email" boleh diisi nama atau email
const login = async (req, res) => {
    try {
        const email = req.body?.email;
        const password = req.body?.password || req.body?.password_hash;
        if (!email || !password) return kirim(res, 400, 'Nama/email dan password wajib diisi!');

        const user = (await userModel.findByEmail(email)) || (await userModel.findByName(email));
        if (!user || !(await bcrypt.compare(String(password), user.password_hash))) {
            return kirim(res, 401, 'Nama/email atau password salah!');
        }
        if (user.status !== 'aktif') return kirim(res, 403, 'Akun belum aktif. Hubungi admin.');

        const payload = { id: user.id, nama: user.nama, email: user.email, peran: user.peran };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });

        kirim(res, 200, 'Login berhasil!', { data: { token, user: payload } });
    } catch (error) {
        gagal(res, error);
    }
};

const getMyProfile = async (req, res) => res.status(200).json({ success: true, data: req.user });

const getAllUsers = async (req, res) => {
    try {
        const data = await userModel.getAllUsers();
        res.status(200).json({ success: true, total: data.length, data });
    } catch (error) {
        gagal(res, error);
    }
};

// Admin: setujui akun, ubah peran, nonaktifkan, atau ubah data anggota
const updateUser = async (req, res) => {
    try {
        const data = { ...req.body };
        delete data.password_hash;
        if (req.body?.password) data.password_hash = await bcrypt.hash(String(req.body.password), 10);

        const result = await userModel.editUser(req.params.id, data);
        if (result.kosong) return kirim(res, 400, 'Tidak ada data yang diubah.');
        if (!result.affectedRows) return kirim(res, 404, 'Pengguna tidak ditemukan.');
        kirim(res, 200, 'Data pengguna diperbarui.');
    } catch (error) {
        gagal(res, error);
    }
};

const deleteUser = async (req, res) => {
    try {
        if (Number(req.params.id) === req.user.id) return kirim(res, 400, 'Tidak bisa menghapus akun sendiri.');
        const result = await userModel.deleteUser(req.params.id);
        if (!result.affectedRows) return kirim(res, 404, 'Pengguna tidak ditemukan.');
        kirim(res, 200, 'Pengguna dihapus.');
    } catch (error) {
        gagal(res, error);
    }
};

module.exports = { register, login, getMyProfile, getAllUsers, updateUser, deleteUser };
