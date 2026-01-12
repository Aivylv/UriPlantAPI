const db = require('../models');
const { fetchFromPublicAPI } = require('../services/plantService');

const searchPlants = async (req, res) => {
    try {
        // 1. Validasi API Key dari Header (API key internal aplikasi Anda, bukan trefel)
        const apiKey = req.headers['x-api-key'];
        if (!apiKey) {
            return res.status(401).json({ message: 'API Key tidak ditemukan!' });
        }

        const user = await db.User.findOne({ where: { apiKey } });
        if (!user) {
            return res.status(403).json({ message: 'API Key tidak valid! Akses ditolak.' });
        }

        // 2. Ambil query dan teruskan ke API trefel.io via service
        const query = (req.query.q || '').trim();

        const results = await fetchFromPublicAPI(query);

        res.json({
            status: 'success',
            requested_by: user.username,
            count: results.length,
            data: results
        });
    } catch (error) {
        res.status(502).json({ message: error.message || 'Gagal mengambil data dari API publik' });
    }
};

module.exports = { searchPlants };