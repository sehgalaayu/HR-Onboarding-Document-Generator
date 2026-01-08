const express = require('express');
const router = express.Router();
const { generateDocument, generatePDF } = require('../services/documentService');
const DocumentHistory = require('../models/DocumentHistory');
const Template = require('../models/Template');
const Clause = require('../models/Clause');

// Generate document preview
router.post('/preview', async (req, res) => {
  try {
    const { employeeInfo, selectedTemplates, selectedClauses } = req.body;

    // Fetch full template and clause data
    const templates = await Template.find({ _id: { $in: selectedTemplates } });
    const clauses = await Clause.find({ _id: { $in: selectedClauses } });

    // Generate document using AI
    const generatedContent = await generateDocument(employeeInfo, templates, clauses);

    res.json({ content: generatedContent });
  } catch (error) {
    console.error('Error generating preview:', error);
    res.status(500).json({ error: error.message });
  }
});

// Generate and download PDF
router.post('/generate', async (req, res) => {
  try {
    const { employeeInfo, selectedTemplates, selectedClauses, generatedBy } = req.body;

    // Fetch full template and clause data
    const templates = await Template.find({ _id: { $in: selectedTemplates } });
    const clauses = await Clause.find({ _id: { $in: selectedClauses } });

    // Generate document using AI
    const generatedContent = await generateDocument(employeeInfo, templates, clauses);

    // Generate PDF
    const pdfBuffer = await generatePDF(generatedContent, employeeInfo);

    // Save to history
    const history = new DocumentHistory({
      employeeName: employeeInfo.name,
      employeeEmail: employeeInfo.email,
      employeePosition: employeeInfo.position,
      selectedElements: {
        templates: selectedTemplates,
        clauses: selectedClauses,
      },
      generatedDocument: generatedContent,
      generatedBy: generatedBy || 'HR Team',
    });
    await history.save();

    // Send PDF
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=onboarding-${employeeInfo.name.replace(/\s+/g, '-')}.pdf`);
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Error generating document:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

