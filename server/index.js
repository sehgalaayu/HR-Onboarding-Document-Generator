// Main server file - Entry point for the backend
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5001;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hr-onboarding')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// API Routes
app.use('/api/templates', require('./routes/templates'));
app.use('/api/clauses', require('./routes/clauses'));
app.use('/api/documents', require('./routes/documents'));
app.use('/api/history', require('./routes/history'));

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'HR Onboarding Document Generator API' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

