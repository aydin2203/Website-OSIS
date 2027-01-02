const poin_jiwa_entriModel = require('../models/poin_jiwa_entriModel');

const filterAkses = (req) => ({});

const bolehLihat = (req, row) => Object.entries(filterAkses(req)).every(([k, v]) => row[k] === v);

const gagal = (res, error) => {
    console.error('Error poin_jiwa_entri:', error.message);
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

const getAllpoin_jiwa_entris = async (req, res) => {
    try {
        const data = await poin_jiwa_entriModel.getAllpoin_jiwa_entris(filterAkses(req));
        res.status(200).json({ success: true, total: data.length, data });
    } catch (error) {
        gagal(res, error);
    }
};

const getpoin_jiwa_entriById = async (req, res) => {
    try {
        const data = await poin_jiwa_entriModel.getpoin_jiwa_entriById(req.params.id);
        if (!data || !bolehLihat(req, data)) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, data });
    } catch (error) {
        gagal(res, error);
    }
};

const createpoin_jiwa_entri = async (req, res) => {
    try {
        const data = { ...req.body };
        data.diinput_oleh = req.user.id;

        const kosong = ['batch_id', 'sesi_id'].filter((k) => data[k] === undefined || data[k] === null || data[k] === '');
        if (kosong.length) {
            return res.status(400).json({ success: false, message: `Wajib diisi: ${kosong.join(', ')}` });
        }

        const result = await poin_jiwa_entriModel.createpoin_jiwa_entri(data);
        res.status(201).json({ success: true, message: 'Data berhasil ditambahkan.', data: { id: result.insertId } });
    } catch (error) {
        gagal(res, error);
    }
};

const updatepoin_jiwa_entri = async (req, res) => {
    try {
        const data = { ...req.body };
        delete data.diinput_oleh;

        const result = await poin_jiwa_entriModel.updatepoin_jiwa_entri(req.params.id, data);
        if (result.kosong) {
            return res.status(400).json({ success: false, message: 'Tidak ada data yang diubah.' });
        }
        if (result.affectedRows === 0) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, message: 'Data berhasil diperbarui.' });
    } catch (error) {
        gagal(res, error);
    }
};

const deletepoin_jiwa_entri = async (req, res) => {
    try {
        const result = await poin_jiwa_entriModel.deletepoin_jiwa_entri(req.params.id);
        if (result.affectedRows === 0) return tidakAda(res, req.params.id);
        res.status(200).json({ success: true, message: 'Data berhasil dihapus.' });
    } catch (error) {
        gagal(res, error);
    }
};

module.exports = { getAllpoin_jiwa_entris, getpoin_jiwa_entriById, createpoin_jiwa_entri, updatepoin_jiwa_entri, deletepoin_jiwa_entri };
