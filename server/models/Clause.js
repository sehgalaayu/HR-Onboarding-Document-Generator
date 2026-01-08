const mongoose = require('mongoose');

const clauseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['company-policies', 'benefits', 'team-intro', 'general'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  keywords: [String],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Clause', clauseSchema);

