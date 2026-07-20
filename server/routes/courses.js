const express = require('express'); const db = require('../db'); const router = express.Router(); router.get('/', (req, res) => { const list = db.prepare('SELECT * FROM courses').all(); res.json({ courses: list }); }); module.exports = router;

// Course by ID route

// Quiz verification

// Course by ID route

// Quiz verification

// Sort price ASC
