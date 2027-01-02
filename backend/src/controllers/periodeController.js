const periodeModel = require('../models/periodeModel');

const filterAkses = (req) => ({});

const bolehLihat = (req, row) => Object.entries(filterAkses(req)).every(([k, v]) => row[k] === v);

const gagal = (res, error) => {
    console.error('Error periode:', error.message);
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

const getAllperiodes = async (req, res) => {
    try {
        const data = await periodeModel.getAllperiodes(filterAkses(req));
        res.status(200).json({ success: true, total: data.length, data });
    } catch (error) {
        gagal(res, error);
    }
};

const getperiodeById = async (req, res) => {
    try {
        const data = await periodeModel.getperiodeById(req.params.id);
        if (!data || !bolehLihat(req, data)) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, data });
    } catch (error) {
        gagal(res, error);
    }
};

const createperiode = async (req, res) => {
    try {
        const data = { ...req.body };

        const kosong = ['nama', 'tgl_mulai', 'tgl_selesai'].filter((k) => data[k] === undefined || data[k] === null || data[k] === '');
        if (kosong.length) {
            return res.status(400).json({ success: false, message: `Wajib diisi: ${kosong.join(', ')}` });
        }

        const result = await periodeModel.createperiode(data);
        res.status(201).json({ success: true, message: 'Data berhasil ditambahkan.', data: { id: result.insertId } });
    } catch (error) {
        gagal(res, error);
    }
};

const updateperiode = async (req, res) => {
    try {
        const data = { ...req.body };

        const result = await periodeModel.updateperiode(req.params.id, data);
        if (result.kosong) {
            return res.status(400).json({ success: false, message: 'Tidak ada data yang diubah.' });
        }
        if (result.affectedRows === 0) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, message: 'Data berhasil diperbarui.' });
    } catch (error) {
        gagal(res, error);
    }
};

const deleteperiode = async (req, res) => {
    try {
        const result = await periodeModel.deleteperiode(req.params.id);
        if (result.affectedRows === 0) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, message: 'Data berhasil dihapus.' });
    } catch (error) {
        gagal(res, error);
    }
};

module.exports = { getAllperiodes, getperiodeById, createperiode, updateperiode, deleteperiode };
