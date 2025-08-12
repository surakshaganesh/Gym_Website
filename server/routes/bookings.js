const express = require('express');
const router = express.Router();
const db = require('../db'); // MySQL connection

// POST - Add a new booking
router.post('/', (req, res) => {
  const { name, email, date, time, trainer } = req.body;

  if (!name || !email || !date || !time || !trainer) {
    return res.status(400).json({ error: 'Please fill all required fields' });
  }

  const sql = `
    INSERT INTO bookings (name, email, date, time, trainer)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, email, date, time, trainer], (err, result) => {
    if (err) {
      console.error('❌ Error inserting booking:', err);
      return res.status(500).json({ error: 'Database insert failed' });
    }

    res.json({
      message: '✅ Booking successful!',
      bookingId: result.insertId
    });
  });
});

// GET - Fetch all bookings
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM bookings ORDER BY created_at DESC';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('❌ Error fetching bookings:', err);
      return res.status(500).json({ error: 'Database fetch failed' });
    }
    res.json(results);
  });
});

module.exports = router;
