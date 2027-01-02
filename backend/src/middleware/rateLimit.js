// Pembatas sederhana per alamat IP, disimpan di memori (hilang saat server restart)
const batasi = (maksimal, menit) => {
    const catatan = new Map();
    const jendela = menit * 60 * 1000;

    return (req, res, next) => {
        const sekarang = Date.now();
        if (catatan.size > 5000) {
            for (const [k, v] of catatan) if (sekarang > v.reset) catatan.delete(k);
        }
        let data = catatan.get(req.ip);
        if (!data || sekarang > data.reset) {
            data = { jumlah: 0, reset: sekarang + jendela };
            catatan.set(req.ip, data);
        }
        if (++data.jumlah > maksimal) {
            return res.status(429).json({ success: false, message: 'Terlalu banyak permintaan, coba lagi nanti.' });
        }
        next();
    };
};

module.exports = { batasi };
