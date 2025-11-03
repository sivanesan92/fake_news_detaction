const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');
const dotenv = require('dotenv');

dotenv.config();

// ========================= REGISTER =========================
router.post('/register', async (req, res) => {
  const { name, username, email, password } = req.body;
  const fullName=name;
  try {
    // Check if username or email already exists
    db.query(
      'SELECT * FROM users WHERE username = ? OR email = ?',
      [username, email],
      async (err, results) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ msg: 'Database error' });
        }
        if (results.length > 0) {
          return res.status(400).json({ msg: 'Username or Email already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert new user
        db.query(
          'INSERT INTO users (full_name, username, email, password) VALUES (?, ?, ?, ?)',
          [fullName, username, email, hashedPassword],
          (err, result) => {
            if (err) {
              console.error(err);
              return res.status(500).json({ msg: 'Error registering user' });
            }
            res.json({ msg: 'User registered successfully' });
          }
        );
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// ========================= LOGIN =========================
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ msg: 'All fields are required' });
  }

  db.query('SELECT * FROM users WHERE username = ?', [username], async (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ msg: 'Database error' });
    }
    if (results.length === 0) {
      return res.status(400).json({ msg: 'Invalid username or password' });
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid username or password' });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.json({
      msg: 'Login successful',
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        username: user.username,
        email: user.email
      }
    });
  });
});

module.exports = router;
