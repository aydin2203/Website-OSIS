const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const verifyToken = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'];
        if(!authHeader) {
            return res.status(401).json({
                success: false,
                message: 'Akses ditolak! Token autentikasi tidak ditemukan'
            });
        }

        if(!authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Format token salah! Gunakan Bearer <token>'
            });
        }

        const token = authHeader.slice(7);
        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Token tidak boleh kosong!'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(401).json({
                success:false,
                message: 'Sesi tidak valid! akun pengguna tidak temukan'
            })
        }

        if (user.status !== 'aktif') {
            return res.status(403).json({ success: false, message: 'Akun tidak aktif.' });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Token tidak valid atau sudah kadaluarsa'
        })
    }
}

// Untuk endpoint publik: tanpa token tetap lanjut, dengan token dikenali
const optionalAuth = (req, res, next) =>
    req.headers['authorization'] ? verifyToken(req, res, next) : next();

const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if(!req.user || !allowedRoles.includes(req.user.peran)) {
            return res.status(403).json({
                success: false,
                message: 'Akses dilarang! Anda tidak memiliki izin untuk fitur ini'
            })
        }
        next();
    }
}

module.exports = {
    verifyToken,
    optionalAuth,
    authorizeRoles
}