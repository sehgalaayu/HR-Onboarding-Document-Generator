const express = require('express');
const router = express.Router();
const Clause = require('../models/Clause');

// Get all clauses
router.get('/', async (req, res) => {
  try {
    const clauses = await Clause.find().sort({ category: 1, title: 1 });
    res.json(clauses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

