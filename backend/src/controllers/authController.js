const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

// 1. REGISTER: Mendaftarkan akun baru (password di-hash)
const register = async (req, res) => {
    try {
        const { nama, email, password_hash, peran, status, tampil_publik } = req.body;

        // Validasi input wajib
        if (!nama || !email || !password_hash || !peran || !status || !tampil_publik) {
            return res.status(400).json({
                success: false,
                message: 'semua form wajib diisi!'
            });
        }

        // Cek apakah nama sudah dipakai
        const existingnama = await userModel.findByName(nama);
        if (existingnama) {
            return res.status(400).json({
                success: false,
                message: 'nama sudah digunakan, silakan pilih nama lain!'
            });
        }

        // Cek apakah email sudah dipakai
        const existingEmail = await userModel.findByEmail(email);
        if (existingEmail) {
            return res.status(400).json({
                success: false,
                message: 'Email sudah terdaftar, silakan gunakan email lain!'
            });
        }

        // Enkripsi / Hashing password dengan bcrypt (Salt rounds = 10)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Simpan ke database
        const result = await userModel.createUser({
            nama,
            email,
            password: hashedPassword,
            peran: peran 
        });

        res.status(201).json({
            success: true,
            message: 'Registrasi pengguna berhasil!',
            data: {
                id: result.insertId,
                nama,
                email,
                peran: peran
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error saat registrasi',
            error: error.message
        });
    }
};

// 2. LOGIN: Autentikasi user & pembuatan token JWT
const login = async (req, res) => {
    try {
        const { email, password } = req.body; // email bisa nama atau email

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'nama/Email dan password wajib diisi!'
            });
        }

        // Cari user berdasarkan nama ATAU email
        let user = await userModel.findByName(email);
        if (!user) {
            user = await userModel.findByEmail(email);
        }

        // Jika user tidak ditemukan
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Kombinasi kredensial (nama/email) tidak ditemukan!'
            });
        }

        // Verifikasi password dengan bcrypt
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: 'Password salah!'
            });
        }

        // Buat JWT Token
        const payload = {
            id: user.id,
            nama: user.nama,
            email: user.email,
            peran: user.peran
        };

        const secret = process.env.JWT_SECRET || 'kunci_rahasia_portofolio_super_aman_12345';
        const expiresIn = process.env.JWT_EXPIRES_IN || '1d';

        const token = jwt.sign(payload, secret, { expiresIn });

        res.status(200).json({
            success: true,
            message: 'Login berhasil!',
            data : {
                token: token,
                user: {
                    id: user.id,
                    nama: user.nama,
                    email: user.email,
                    peran: user.peran
            }}
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error saat login',
            error: error.message
        });
    }
};

// 3. GET PROFILE / ME: Melihat data user yang sedang login saat ini
const getMyProfile = async (req, res) => {
    try {
        // req.user diisi oleh middleware verifyToken
        const user = await userModel.findById(req.user.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Data pengguna tidak ditemukan'
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

// 4. GET ALL USERS: Melihat semua user (Hanya peran admin)
const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.getAllUsers();
        res.status(200).json({
            success: true,
            total: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

module.exports = {
    register,
    login,
    getMyProfile,
    getAllUsers
};