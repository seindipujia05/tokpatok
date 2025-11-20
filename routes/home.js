const express = require('express');
const router = express.Router();

// Data menu contoh
const menu = [
  { id: 1, name: 'Paket 1', price: 10000, image: '/images/paket1.jpg', description: 'Nasi + Ayam Geprek + Air Botol' },
  { id: 2, name: 'Paket 2', price: 12000, image: '/images/paket2.jpg', description: 'Nasi + Paha/Sayap + Air Botol' },
  { id: 3, name: 'Paket 3', price: 13000, image: '/images/paket3.jpg', description: 'Nasi + Dada Krispi + Air Botol' },
];

// Route GET beranda
router.get('/', async (req, res) => {
  try {
    res.json({
      message: 'Data beranda Tok Patok',
      location: 'Jl. Raya Larangan Badung Palengaan',
      distance: '5 KM',
      popularMenus: menu,
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});


router.get('/search', (req, res) => {
  try {
    const keyword = req.query.keyword;

    if (!keyword) {
      return res.status(400).json({ message: 'Masukkan keyword pencarian' });
    }

    // Cari berdasarkan name atau description
    const results = menu.filter(item =>
      item.name.toLowerCase().includes(keyword.toLowerCase()) ||
      item.description.toLowerCase().includes(keyword.toLowerCase())
    );

    if (results.length === 0) {
      return res.status(404).json({ message: 'Menu tidak ditemukan' });
    }

    res.json({
      message: 'Hasil pencarian',
      keyword,
      results
    });

  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});


router.post('/buy', (req, res) => {
  try {
    const { menuId, quantity } = req.body;

    if (!menuId || !quantity) {
      return res.status(400).json({ message: 'menuId dan quantity harus diisi' });
    }

    const selectedMenu = menu.find((item) => item.id === Number(menuId));

    if (!selectedMenu) {
      return res.status(404).json({ message: 'Menu tidak ditemukan' });
    }

    const totalPrice = selectedMenu.price * quantity;

    const transaction = {
      message: 'Pembelian berhasil',
      product: selectedMenu.name,
      pricePerItem: selectedMenu.price,
      quantity: quantity,
      total: totalPrice,
      timestamp: new Date(),
    };

    res.json(transaction);

  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

module.exports = router;
