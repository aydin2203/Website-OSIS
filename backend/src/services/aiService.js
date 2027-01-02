// Membuat draf dokumen OSIS dengan Ollama (model AI lokal, gratis)
const fs = require('fs');
const path = require('path');

const buatDraf = async (jenis, konsep) => {
    if (!process.env.AI_MODEL) {
        const error = new Error('AI_MODEL belum diisi');
        error.code = 'AI_BELUM_SIAP';
        throw error;
    }

    // Contoh dokumen lama (opsional): services/contoh/proposal.txt, surat.txt, dst.
    const file = path.join(__dirname, 'contoh', `${jenis}.txt`);
    const contoh = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';

    const sistem = 'Susun dokumen resmi OSIS SMK Telkom Makassar dalam bahasa Indonesia baku. '
        + 'Jangan mengarang nama, tanggal, atau nominal; tulis [ISI] jika tidak diketahui.'
        + (contoh ? ` Ikuti format contoh berikut, tetapi jangan menyalin datanya.\n\nCONTOH:\n${contoh}` : '');

    const res = await fetch(`${process.env.OLLAMA_URL || 'http://localhost:11434'}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(280000),
        body: JSON.stringify({
            model: process.env.AI_MODEL,
            stream: false,
            options: { num_ctx: 8192 },
            messages: [
                { role: 'system', content: sistem },
                { role: 'user', content: `Buat draf ${jenis}. Konsep: ${konsep}` }
            ]
        })
    });

    if (!res.ok) throw new Error(`Ollama membalas ${res.status}`);
    return (await res.json()).message.content;
};

module.exports = { buatDraf };
