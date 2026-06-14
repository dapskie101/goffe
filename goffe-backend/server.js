const express = require('express')
const mysql = require('mysql2')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

// KONEKSI DATABASE
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

db.connect(function(err) {
  if (err) {
    console.error('❌ Gagal konek ke database:', err.message)
    return
  }
  console.log('✅ Berhasil konek ke database MySQL!')
})

// =====================
// API ROUTES
// =====================

// GET semua pesanan
app.get('/api/pesanan', function(req, res) {
  const query = `
    SELECT p.*, GROUP_CONCAT(i.nama_menu, ' (Rp ', i.harga, ')' SEPARATOR ', ') as items
    FROM pesanan p
    LEFT JOIN item_pesanan i ON p.id = i.pesanan_id
    GROUP BY p.id
    ORDER BY p.waktu DESC
  `
  db.query(query, function(err, results) {
    if (err) {
      res.status(500).json({ error: err.message })
      return
    }
    res.json({ success: true, data: results })
  })
})

// POST buat pesanan baru
app.post('/api/pesanan', function(req, res) {
  const { items, total, kode_promo, diskon } = req.body

  if (!items || items.length === 0) {
    res.status(400).json({ error: 'Items tidak boleh kosong!' })
    return
  }

  // simpan ke tabel pesanan
  const queryPesanan = 'INSERT INTO pesanan (total, kode_promo, diskon) VALUES (?, ?, ?)'
  db.query(queryPesanan, [total, kode_promo || null, diskon || 0], function(err, result) {
    if (err) {
      res.status(500).json({ error: err.message })
      return
    }

    const pesananId = result.insertId

    // simpan items ke tabel item_pesanan
    const queryItems = 'INSERT INTO item_pesanan (pesanan_id, nama_menu, harga) VALUES ?'
    const values = items.map(i => [pesananId, i.nama, i.harga])

    db.query(queryItems, [values], function(err) {
      if (err) {
        res.status(500).json({ error: err.message })
        return
      }
      res.status(201).json({
        success: true,
        message: 'Pesanan berhasil disimpan!',
        pesanan_id: pesananId
      })
    })
  })
})

// GET detail pesanan by id
app.get('/api/pesanan/:id', function(req, res) {
  const id = req.params.id
  const query = `
    SELECT p.*, i.nama_menu, i.harga
    FROM pesanan p
    LEFT JOIN item_pesanan i ON p.id = i.pesanan_id
    WHERE p.id = ?
  `
  db.query(query, [id], function(err, results) {
    if (err) {
      res.status(500).json({ error: err.message })
      return
    }
    res.json({ success: true, data: results })
  })
})

// PATCH update status pesanan
app.patch('/api/pesanan/:id/status', function(req, res) {
  const id = req.params.id
  const { status } = req.body
  const query = 'UPDATE pesanan SET status = ? WHERE id = ?'
  db.query(query, [status, id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message })
      return
    }
    res.json({ success: true, message: 'Status pesanan diupdate!' })
  })
})

// START SERVER
const PORT = process.env.PORT || 3001
// DELETE hapus pesanan
app.delete('/api/pesanan/:id', function(req, res) {
  const id = req.params.id
  db.query('DELETE FROM item_pesanan WHERE pesanan_id = ?', [id], function(err) {
    if (err) {
      res.status(500).json({ error: err.message })
      return
    }
    db.query('DELETE FROM pesanan WHERE id = ?', [id], function(err) {
      if (err) {
        res.status(500).json({ error: err.message })
        return
      }
      res.json({ success: true, message: 'Pesanan dihapus!' })
    })
  })
})
app.listen(PORT, function() {
  console.log(`🚀 Server Goffe berjalan di http://localhost:${PORT}`)
})