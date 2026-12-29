const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config();

const db = require('./config/db')
const app = express();
const PORT = process.env.PORT

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const periodeRoutes = require('./routes/periodeRoutes');
const divisiRoutes = require('./routes/divisiRoutes');
const kepengurusanRoutes = require('./routes/kepengrusanRoutes');
const program_kerjaRoutes = require('./routes/program_kerjaRoutes');
const program_infoRoutes = require('./routes/program_infoRoutes');
const agendaRoutes = require('./routes/agendaRoutes');
const beritaRoutes = require('./routes/beritaRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/periode', periodeRoutes);
app.use('/api/divisi', divisiRoutes);
app.use('/api/kepengurusan', kepengurusanRoutes);
app.use('/api/program_kerja', program_kerjaRoutes);
app.use('/api/program_info', program_infoRoutes);
app.use('/api/agenda', agendaRoutes);
app.use('/api/berita', beritaRoutes);


app.listen(PORT, () => {
    console.log(`====================================`)
    console.log(`server berjalan di http://localhost:${PORT}`)
    console.log(`====================================`)
});