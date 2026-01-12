const axios = require('axios');

// Ambil data tanaman dari API publik Trefle (trefle.io)
// Mengembalikan array tanaman terstruktur sederhana { id, name, type, water, image }
const fetchFromPublicAPI = async (query) => {
    try {
        if (!query || !query.trim()) {
            return [];
        }
        const apiKey = 'usr-Q7rO8geu3HW3FeZrvOlKkbCskemxu0Oq6gkeu0_NOlQ';
        // Perbaikan endpoint: gunakan Trefle API resmi
        const url = `https://trefle.io/api/v1/plants/search?token=${apiKey}&q=${encodeURIComponent(query)}`;
        const response = await axios.get(url, {
            headers: {
                'Accept': 'application/json'
            },
            timeout: 15000
        });

        const data = response.data?.data || response.data || [];
        // Kembalikan data mentah dari Trefle agar frontend bisa menampilkan semua field yang tersedia
        return Array.isArray(data) ? data : [];
    } catch (error) {
        // Propagasikan error dengan pesan ringkas agar ditangani controller
        const msg = error.response?.data?.message || error.message || 'Gagal menghubungi API Eksternal';
        throw new Error(msg);
    }
};

module.exports = { fetchFromPublicAPI };