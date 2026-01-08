// Seed script - Populates database with sample templates and clauses
const mongoose = require('mongoose');
require('dotenv').config();
const Template = require('../models/Template');
const Clause = require('../models/Clause');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hr-onboarding');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Template.deleteMany({});
    await Clause.deleteMany({});

    // Seed Templates
    const templates = [
      {
        name: 'Company Code of Conduct',
        category: 'company-policies',
        description: 'Basic code of conduct policy',
        content: `Our company is committed to maintaining the highest standards of ethical conduct. All employees are expected to:

1. Act with integrity and honesty in all business dealings
2. Respect colleagues, clients, and partners
3. Maintain confidentiality of sensitive information
4. Comply with all applicable laws and regulations
5. Report any violations or concerns to management

Violations of this code may result in disciplinary action, up to and including termination.`
      },
      {
        name: 'Workplace Safety Policy',
        category: 'company-policies',
        description: 'Workplace safety guidelines',
        content: `Safety is our top priority. All employees must:

- Follow all safety protocols and procedures
- Report any hazards or unsafe conditions immediately
- Use personal protective equipment when required
- Attend mandatory safety training sessions
- Participate in emergency drills

Your safety and the safety of your colleagues is everyone's responsibility.`
      },
      {
        name: 'Health Insurance Benefits',
        category: 'benefits',
        description: 'Health insurance coverage details',
        content: `We offer comprehensive health insurance coverage:

- Medical, dental, and vision insurance
- Coverage begins on your first day of employment
- Company covers 80% of premiums
- Dependent coverage available
- Access to a network of healthcare providers

Please contact HR to enroll and select your plan options.`
      },
      {
        name: 'Paid Time Off Policy',
        category: 'benefits',
        description: 'PTO and vacation policy',
        content: `Paid Time Off (PTO) Policy:

- Accrue 15 days of PTO in your first year
- PTO increases with years of service
- PTO can be used for vacation, personal time, or illness
- Request time off through the HR portal
- Unused PTO may carry over up to 5 days per year

Plan your time off in advance and coordinate with your manager.`
      },
      {
        name: 'Team Introduction',
        category: 'team-intro',
        description: 'Welcome message from the team',
        content: `Welcome to our team! We're excited to have you join us.

Our team values collaboration, innovation, and continuous learning. You'll be working alongside experienced professionals who are committed to your success.

Key team members:
- Your direct manager will be your primary point of contact
- HR team is available for any questions or concerns
- IT support is available for technical assistance

We look forward to working with you!`
      }
    ];

    // Seed Clauses
    const clauses = [
      {
        title: 'Remote Work Policy',
        category: 'company-policies',
        keywords: ['remote', 'work from home', 'flexible'],
        content: `Remote work is available for eligible positions. Employees must:
- Have a dedicated workspace
- Maintain regular communication with the team
- Attend required in-person meetings
- Follow all company policies while working remotely`
      },
      {
        title: 'Professional Development',
        category: 'benefits',
        keywords: ['training', 'development', 'learning'],
        content: `We invest in your growth:
- Annual training budget per employee
- Access to online learning platforms
- Conference and workshop opportunities
- Mentorship programs available`
      },
      {
        title: 'Diversity and Inclusion',
        category: 'general',
        keywords: ['diversity', 'inclusion', 'culture'],
        content: `We are committed to creating an inclusive workplace where everyone feels valued and respected. We celebrate diversity and believe it makes us stronger as a team.`
      }
    ];

    await Template.insertMany(templates);
    await Clause.insertMany(clauses);

    console.log('✅ Sample data seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

