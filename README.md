# HR Onboarding Document Generator

A simple AI-powered system for generating customized onboarding documents for new employees.

## Screenshots

### Main Application Interface
![Main Interface](snapshots/Screenshot%202026-01-08%20at%206.28.50%20PM.JPG)

### Employee Information Form
![Employee Form](snapshots/Screenshot%202026-01-08%20at%206.32.54%20PM.JPG)

### Template Selection
![Template Selection](snapshots/Screenshot%202026-01-08%20at%206.33.00%20PM.JPG)

### Additional Clauses Selection
![Clause Selection](snapshots/Screenshot%202026-01-08%20at%206.33.05%20PM.JPG)

### Document Preview
![Document Preview](snapshots/Screenshot%202026-01-08%20at%206.33.09%20PM.JPG)

### Generated PDF Document
![Generated PDF](snapshots/Screenshot%202026-01-08%20at%206.33.29%20PM.JPG)

## Features

- 📝 Select onboarding templates and clauses
- 🤖 AI-powered document generation (OpenAI)
- 📄 PDF download with preview
- 📊 Track document generation history

## Quick Start

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. Setup MongoDB

**Option A - Local (macOS):**
```bash
brew services start mongodb-community
```

**Option B - Cloud (MongoDB Atlas):**
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create free cluster and get connection string
3. Update `.env` file (see step 3)

### 3. Create `.env` File

Create `server/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/hr-onboarding
PORT=5001
OPENAI_API_KEY=your_key_here
```

> **Note:** OpenAI API key is optional. Without it, the app uses a simple fallback method.

### 4. Seed Sample Data
```bash
cd server
node scripts/seedData.js
```

### 5. Start Application
```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## How to Use

1. Fill in employee information (name, email, position)
2. Select templates (company policies, benefits, etc.)
3. Select additional clauses if needed
4. Click "Preview Document" to see the result
5. Click "Generate & Download PDF" to download

## Project Structure

```
├── client/          # React frontend
│   └── src/
│       ├── App.js   # Main component
│       └── index.css
├── server/          # Express backend
│   ├── models/      # Database models
│   ├── routes/      # API endpoints
│   ├── services/    # Document generation
│   └── scripts/     # Seed data script
└── README.md
```

## Tech Stack

- **Frontend:** React
- **Backend:** Node.js + Express
- **Database:** MongoDB
- **AI:** OpenAI (optional)
- **PDF:** PDFKit

## Troubleshooting

- **MongoDB not connecting:** Make sure MongoDB is running (`brew services start mongodb-community`)
- **Port in use:** Change `PORT` in `server/.env`
- **No OpenAI key:** App works without it, just uses simpler document generation

## License

MIT
