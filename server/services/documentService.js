const OpenAI = require('openai');
const PDFDocument = require('pdfkit');

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

// Generate document using AI or fallback
async function generateDocument(employeeInfo, templates, clauses) {
  // Try AI generation if API key is available
  if (openai) {
    try {
      const prompt = `Create a professional onboarding document for ${employeeInfo.name} (${employeeInfo.position}).
      
Include these sections:
${templates.map(t => `- ${t.name}: ${t.content}`).join('\n')}
${clauses.map(c => `- ${c.title}: ${c.content}`).join('\n')}

Format as a professional, well-structured document with clear headings.`;

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are a professional HR document writer." },
          { role: "user", content: prompt }
        ],
        max_tokens: 2000,
      });

      return completion.choices[0].message.content;
    } catch (error) {
      console.error('AI generation failed, using fallback:', error.message);
    }
  }

  // Fallback: simple document generation
  let doc = `ONBOARDING DOCUMENT\n==================\n\n`;
  doc += `Employee: ${employeeInfo.name}\nEmail: ${employeeInfo.email}\nPosition: ${employeeInfo.position}\nStart Date: ${employeeInfo.startDate || 'TBD'}\n\n`;
  doc += `Welcome! This document contains important information for your onboarding.\n\n`;

  ['company-policies', 'benefits', 'team-intro'].forEach(category => {
    const items = templates.filter(t => t.category === category);
    if (items.length > 0) {
      doc += `${category.toUpperCase().replace('-', ' ')}\n${'='.repeat(category.length)}\n\n`;
      items.forEach(t => doc += `${t.name}\n${t.content}\n\n`);
    }
  });

  clauses.forEach(c => doc += `${c.title}\n${c.content}\n\n`);
  return doc;
}

// Generate PDF from content
async function generatePDF(content, employeeInfo) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        margins: { top: 50, bottom: 50, left: 50, right: 50 }
      });

      const buffers = [];
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => {
        const pdfBuffer = Buffer.concat(buffers);
        resolve(pdfBuffer);
      });
      doc.on('error', reject);

      // Add title
      doc.fontSize(20).text('ONBOARDING DOCUMENT', { align: 'center' });
      doc.moveDown();

      // Add employee info
      doc.fontSize(14).text(`Employee: ${employeeInfo.name}`);
      doc.fontSize(12).text(`Email: ${employeeInfo.email}`);
      doc.text(`Position: ${employeeInfo.position}`);
      doc.text(`Start Date: ${employeeInfo.startDate || 'TBD'}`);
      doc.moveDown(2);

      // Add content (split by lines and format)
      const lines = content.split('\n');
      let currentFontSize = 12;
      
      lines.forEach(line => {
        if (line.trim() === '') {
          doc.moveDown(0.5);
        } else if (line.match(/^[A-Z\s]+$/) && line.length < 50) {
          // Likely a heading
          doc.fontSize(14).font('Helvetica-Bold').text(line);
          doc.moveDown(0.5);
        } else {
          doc.fontSize(12).font('Helvetica').text(line);
        }
      });

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

module.exports = {
  generateDocument,
  generatePDF,
};

