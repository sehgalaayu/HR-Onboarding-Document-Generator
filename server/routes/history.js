const express = require('express');
const router = express.Router();
const DocumentHistory = require('../models/DocumentHistory');

// Get all document history
router.get('/', async (req, res) => {
  try {
    const history = await DocumentHistory.find().sort({ generatedAt: -1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

