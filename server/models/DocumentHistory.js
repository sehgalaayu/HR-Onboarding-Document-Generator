const mongoose = require('mongoose');

const documentHistorySchema = new mongoose.Schema({
  employeeName: {
    type: String,
    required: true,
  },
  employeeEmail: {
    type: String,
    required: true,
  },
  employeePosition: {
    type: String,
    required: true,
  },
  selectedElements: {
    templates: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Template' }],
    clauses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Clause' }],
  },
  generatedDocument: {
    type: String, // Store the generated content
  },
  documentUrl: {
    type: String, // URL to the generated PDF
  },
  generatedAt: {
    type: Date,
    default: Date.now,
  },
  generatedBy: {
    type: String, // HR person who generated it
  },
});

module.exports = mongoose.model('DocumentHistory', documentHistorySchema);

