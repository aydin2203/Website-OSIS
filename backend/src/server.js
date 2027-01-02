const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

// .env berada di folder src, jadi path-nya ditulis jelas
dotenv.config({ path: require('path').join(__dirname, '.env') });

const db = require('./config/db')
const app = express();
const PORT = process.env.PORT

app.use(cors());
app.use(express.json());

const pengaturan_situsRoutes = require('./routes/pengaturan_situsRoutes');
const authRoutes = require('./routes/authRoutes');
const periodeRoutes = require('./routes/periodeRoutes');
const divisiRoutes = require('./routes/divisiRoutes');
const kepengurusanRoutes = require('./routes/kepengurusanRoutes');
const program_kerjaRoutes = require('./routes/program_kerjaRoutes');
const program_infoRoutes = require('./routes/program_infoRoutes');
const agendaRoutes = require('./routes/agendaRoutes');
const beritaRoutes = require('./routes/beritaRoutes');
const mitraRoutes = require('./routes/mitraRoutes');
const wrappedRoutes = require('./routes/wrappedRoutes');
const absensi_detailRoutes = require('./routes/absensi_detailRoutes');
const absensi_sesiRoutes = require('./routes/absensi_sesiRoutes');
const admin_trialRoutes = require('./routes/admin_trialRoutes');
const dokumenRoutes = require('./routes/dokumenRoutes');
const dokumentasiRoutes = require('./routes/dokumentasiRoutes');
const kerja_samaRoutes = require('./routes/kerja_samaRoutes');
const masukan_anggotaRoutes = require('./routes/masukan_anggotaRoutes');
const notifikasiRoutes = require('./routes/notifikasiRoutes');
const persetujuanRoutes = require('./routes/persetujuanRoutes');
const piketRoutes = require('./routes/piketRoutes');
const piket_petugasRoutes = require('./routes/piket_petugasRoutes');
const poin_jiwa_batchRoutes = require('./routes/poin_jiwa_batchRoutes');
const poin_jiwa_entriRoutes = require('./routes/poin_jiwa_entriRoutes');
const saran_publikRoutes = require('./routes/saran_publikRoutes');
const surat_peringatanRoutes = require('./routes/surat_peringatanRoutes');
const template_dokumenRoutes = require('./routes/template_dokumenRoutes');
const tugasRoutes = require('./routes/tugasRoutes');
const tugas_penerimaRoutes = require('./routes/tugas_penerimaRoutes')

app.use('/api/auth', authRoutes);
app.use('/api/periode', periodeRoutes);
app.use('/api/divisi', divisiRoutes);
app.use('/api/kepengurusan', kepengurusanRoutes);
app.use('/api/program_kerja', program_kerjaRoutes);
app.use('/api/program_info', program_infoRoutes);
app.use('/api/agenda', agendaRoutes);
app.use('/api/berita', beritaRoutes);
app.use('/api/mitra', mitraRoutes);
app.use('/api/wrapped', wrappedRoutes);
app.use('/api/absensi_detail', absensi_detailRoutes);
app.use('/api/absensi_sesi', absensi_sesiRoutes);
app.use('/api/admin_trial', admin_trialRoutes);
app.use('/api/dokumen', dokumenRoutes);
app.use('/api/dokumentasi', dokumentasiRoutes);
app.use('/api/kerja_sama', kerja_samaRoutes);
app.use('/api/masukan_anggota', masukan_anggotaRoutes);
app.use('/api/notifikasi', notifikasiRoutes);
app.use('/api/persetujuan', persetujuanRoutes);
app.use('/api/piket', piketRoutes);
app.use('/api/piket_petugas', piket_petugasRoutes);
app.use('/api/poin_jiwa_batch', poin_jiwa_batchRoutes);
app.use('/api/poin_jiwa_entri', poin_jiwa_entriRoutes);
app.use('/api/saran_publik', saran_publikRoutes);
app.use('/api/surat_peringatan', surat_peringatanRoutes);
app.use('/api/template_dokumen', template_dokumenRoutes);
app.use('/api/tugas', tugasRoutes);
app.use('/api/tugas_penerima', tugas_penerimaRoutes);


app.use('/api/pengaturan_situs', pengaturan_situsRoutes);

// Alamat tidak ditemukan dan error yang tidak tertangani
app.use((req, res) => res.status(404).json({ success: false, message: 'Endpoint tidak ditemukan.' }));
app.use((err, req, res, next) => {
    console.error(err.message);
    const status = err.status || 500;
    res.status(status).json({ success: false, message: status < 500 ? 'Permintaan tidak valid.' : 'Terjadi kesalahan pada server.' });
});

app.listen(PORT, () => {
    console.log(`=========================================`)
    console.log(`server berjalan di http://localhost:${PORT}`)
    console.log(`=========================================`)
});