const pengaturan_situsModel = require('../models/pengaturan_situsModel');

const filterAkses = (req) => ({});

const bolehLihat = (req, row) => Object.entries(filterAkses(req)).every(([k, v]) => row[k] === v);

const gagal = (res, error) => {
    console.error('Error pengaturan_situs:', error.message);
    if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ success: false, message: 'Data sudah ada.' });
    }
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
        return res.status(409).json({ success: false, message: 'Data masih dipakai di tabel lain.' });
    }
    if (error.sqlState && ['22', '23', 'HY'].includes(error.sqlState.slice(0, 2))) {
        return res.status(400).json({ success: false, message: 'Isian tidak valid, periksa kembali datanya.' });
    }
    return res.status(500).json({ success: false, message: 'Terjadi kesalahan pada server.' });
};

const tidakAda = (res, id) => res.status(404).json({ success: false, message: `Data dengan ID ${id} tidak ditemukan.` });

const getAllpengaturan_situss = async (req, res) => {
    try {
        const data = await pengaturan_situsModel.getAllpengaturan_situss(filterAkses(req));
        res.status(200).json({ success: true, total: data.length, data });
    } catch (error) {
        gagal(res, error);
    }
};

const getpengaturan_situsById = async (req, res) => {
    try {
        const data = await pengaturan_situsModel.getpengaturan_situsById(req.params.id);
        if (!data || !bolehLihat(req, data)) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, data });
    } catch (error) {
        gagal(res, error);
    }
};

const createpengaturan_situs = async (req, res) => {
    try {
        const data = { ...req.body };

        const kosong = ['bagian', 'kunci', 'nilai'].filter((k) => data[k] === undefined || data[k] === null || data[k] === '');
        if (kosong.length) {
            return res.status(400).json({ success: false, message: `Wajib diisi: ${kosong.join(', ')}` });
        }

        const result = await pengaturan_situsModel.createpengaturan_situs(data);
        res.status(201).json({ success: true, message: 'Data berhasil ditambahkan.', data: { id: result.insertId } });
    } catch (error) {
        gagal(res, error);
    }
};

const updatepengaturan_situs = async (req, res) => {
    try {
        const data = { ...req.body };

        const result = await pengaturan_situsModel.updatepengaturan_situs(req.params.id, data);
        if (result.kosong) {
            return res.status(400).json({ success: false, message: 'Tidak ada data yang diubah.' });
        }
        if (result.affectedRows === 0) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, message: 'Data berhasil diperbarui.' });
    } catch (error) {
        gagal(res, error);
    }
};

const deletepengaturan_situs = async (req, res) => {
    try {
        const result = await pengaturan_situsModel.deletepengaturan_situs(req.params.id);
        if (result.affectedRows === 0) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, message: 'Data berhasil dihapus.' });
    } catch (error) {
        gagal(res, error);
    }
};

module.exports = { getAllpengaturan_situss, getpengaturan_situsById, createpengaturan_situs, updatepengaturan_situs, deletepengaturan_situs };
