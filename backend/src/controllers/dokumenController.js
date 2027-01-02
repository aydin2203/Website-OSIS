const dokumenModel = require('../models/dokumenModel');
const { buatDraf } = require('../services/aiService');

const filterAkses = (req) => ({});

const bolehLihat = (req, row) => Object.entries(filterAkses(req)).every(([k, v]) => row[k] === v);

const gagal = (res, error) => {
    console.error('Error dokumen:', error.message);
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

const getAlldokumens = async (req, res) => {
    try {
        const data = await dokumenModel.getAlldokumens(filterAkses(req));
        res.status(200).json({ success: true, total: data.length, data });
    } catch (error) {
        gagal(res, error);
    }
};

const getdokumenById = async (req, res) => {
    try {
        const data = await dokumenModel.getdokumenById(req.params.id);
        if (!data || !bolehLihat(req, data)) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, data });
    } catch (error) {
        gagal(res, error);
    }
};

const createdokumen = async (req, res) => {
    try {
        const data = { ...req.body };
        data.dibuat_oleh = req.user.id;

        const kosong = ['jenis', 'judul'].filter((k) => data[k] === undefined || data[k] === null || data[k] === '');
        if (kosong.length) {
            return res.status(400).json({ success: false, message: `Wajib diisi: ${kosong.join(', ')}` });
        }

        const result = await dokumenModel.createdokumen(data);
        res.status(201).json({ success: true, message: 'Data berhasil ditambahkan.', data: { id: result.insertId } });
    } catch (error) {
        gagal(res, error);
    }
};

const updatedokumen = async (req, res) => {
    try {
        const data = { ...req.body };
        delete data.dibuat_oleh;

        const result = await dokumenModel.updatedokumen(req.params.id, data);
        if (result.kosong) {
            return res.status(400).json({ success: false, message: 'Tidak ada data yang diubah.' });
        }
        if (result.affectedRows === 0) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, message: 'Data berhasil diperbarui.' });
    } catch (error) {
        gagal(res, error);
    }
};

const deletedokumen = async (req, res) => {
    try {
        const result = await dokumenModel.deletedokumen(req.params.id);
        if (result.affectedRows === 0) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, message: 'Data berhasil dihapus.' });
    } catch (error) {
        gagal(res, error);
    }
};

// Buat draf dokumen dengan AI, hasilnya selalu berstatus draf
const generatedokumen = async (req, res) => {
    const { jenis, judul, konsep, program_id } = req.body || {};
    if (!['proposal', 'surat', 'sk', 'lpj', 'rencana'].includes(jenis) || !judul || !konsep) {
        return res.status(400).json({ success: false, message: 'jenis, judul, dan konsep wajib diisi.' });
    }
    if (String(konsep).length > 4000) {
        return res.status(400).json({ success: false, message: 'Konsep maksimal 4000 karakter.' });
    }

    let isi;
    try {
        isi = await buatDraf(jenis, konsep);
    } catch (error) {
        console.error('Error AI:', error.message);
        const belumSiap = error.code === 'AI_BELUM_SIAP' || error.code === 'MODULE_NOT_FOUND';
        return res.status(belumSiap ? 503 : 502).json({
            success: false,
            message: belumSiap ? 'Fitur AI belum dipasang di server.' : 'Layanan AI sedang bermasalah, coba lagi.'
        });
    }

    try {
        const result = await dokumenModel.createdokumen({
            jenis, judul, program_id, prompt_ai: konsep, isi, status: 'draf', dibuat_oleh: req.user.id
        });
        res.status(201).json({ success: true, data: { id: result.insertId, isi } });
    } catch (error) {
        gagal(res, error);
    }
};

module.exports = { generatedokumen, getAlldokumens, getdokumenById, createdokumen, updatedokumen, deletedokumen };
