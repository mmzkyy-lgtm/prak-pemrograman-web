const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const PORT = 3000;

// Sesuaikan dengan konfigurasi MySQL kamu
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'db_kampus',
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// READ: ambil semua mahasiswa
app.get('/api/mahasiswa', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM mahasiswa ORDER BY id ASC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE: tambah mahasiswa
app.post('/api/mahasiswa', async (req, res) => {
  const { nim, nama, jurusan, email } = req.body;
  if (!nim || !nama || !jurusan || !email) {
    return res.status(400).json({ message: 'Semua kolom wajib diisi.' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO mahasiswa (nim, nama, jurusan, email) VALUES (?, ?, ?, ?)',
      [nim, nama, jurusan, email]
    );
    res.status(201).json({ id: result.insertId, nim, nama, jurusan, email });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'NIM sudah terdaftar!' });
    }
    res.status(500).json({ message: err.message });
  }
});

// UPDATE: ubah mahasiswa
app.put('/api/mahasiswa/:id', async (req, res) => {
  const { nim, nama, jurusan, email } = req.body;
  try {
    await pool.query(
      'UPDATE mahasiswa SET nim = ?, nama = ?, jurusan = ?, email = ? WHERE id = ?',
      [nim, nama, jurusan, email, req.params.id]
    );
    res.json({ id: Number(req.params.id), nim, nama, jurusan, email });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'NIM sudah terdaftar!' });
    }
    res.status(500).json({ message: err.message });
  }
});

// DELETE: hapus mahasiswa
app.delete('/api/mahasiswa/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM mahasiswa WHERE id = ?', [req.params.id]);
    res.json({ message: 'Data berhasil dihapus.' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
