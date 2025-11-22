# NIYAMR AI - PDF Rule Checker

A modern full-stack web application that validates PDF documents against custom rules using Google Gemini AI. Built for the NIYAMR AI 48-hour developer assignment.

![PDF Rule Checker](./screenshot.png)

## ✨ Features

- **AI-Powered Validation**: Uses Google Gemini 1.5 Flash (FREE) to intelligently check documents
- **Simple Interface**: Upload PDF, enter up to 3 rules, get instant results
- **Detailed Analysis**: Each rule gets:
  - Pass/Fail status
  - Evidence sentence from the document
  - AI reasoning
  - Confidence score (0-100)
- **Premium Design**: Modern dark mode UI with glassmorphism and smooth animations
- **Responsive**: Works beautifully on desktop and mobile devices

## 🚀 Tech Stack

### Backend
- **Node.js** + **Express.js** - REST API server
- **Google Gemini AI** - Free LLM for document analysis
- **pdf-parse** - PDF text extraction
- **multer** - File upload handling

### Frontend
- **React** + **Vite** - Modern, fast development
- **Axios** - HTTP client
- **Premium CSS** - Custom design system with animations

## 📋 Prerequisites

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **Google Gemini API Key** (Free) - [Get it here](https://aistudio.google.com/app/apikey)

## 🛠️ Installation

### 1. Clone or Download the Project

```bash
cd pdf-rule-checker
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

**Important:** Open the `.env` file and add your Gemini API key:
```
GEMINI_API_KEY=your_actual_api_key_here
PORT=3001
```

**How to get your FREE Gemini API key:**
1. Visit https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy and paste it into your `.env` file

### 3. Frontend Setup

```bash
# Navigate to frontend folder (from project root)
cd frontend

# Install dependencies
npm install
```

## ▶️ Running the Application

You need to run both backend and frontend servers.

### Start the Backend

```bash
# In the backend folder
cd backend
npm start
```

You should see:
```
🚀 PDF Rule Checker API running on http://localhost:3001
✅ Gemini API key configured
```

### Start the Frontend

Open a **new terminal** window:

```bash
# In the frontend folder
cd frontend
npm run dev
```

The app will open automatically at: **http://localhost:5173**

## 📖 How to Use

1. **Upload a PDF**: Click the upload area and select any PDF file (2-10 pages recommended)

2. **Enter Rules**: Type up to 3 rules you want to check. Examples:
   - "The document must have a purpose section"
   - "The document must mention at least one date"
   - "The document must define at least one term"
   - "The document must mention who is responsible"
   - "The document must list requirements"

3. **Check Document**: Click the "✨ Check Document" button

4. **View Results**: See a detailed table with:
   - Pass/Fail status for each rule
   - Evidence quote from the document
   - AI reasoning
   - Confidence percentage

## 🌐 API Documentation

### POST `/api/check-pdf`

Check a PDF against custom rules.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body:
  - `pdf` (file): PDF file to check
  - `rules` (JSON array): Array of rule strings

**Example using curl:**
```bash
curl -X POST http://localhost:3001/api/check-pdf \
  -F "pdf=@document.pdf" \
  -F 'rules=["Must mention a date", "Must have a purpose", "Must define terms"]'
```

**Response:**
```json
{
  "success": true,
  "fileName": "document.pdf",
  "numPages": 5,
  "results": [
    {
      "rule": "Must mention a date",
      "status": "pass",
      "evidence": "Published on January 15, 2024",
      "reasoning": "Document clearly states publication date",
      "confidence": 95
    }
  ]
}
```

## 📁 Project Structure

```
pdf-rule-checker/
├── backend/
│   ├── server.js           # Express server
│   ├── pdfProcessor.js     # PDF text extraction
│   ├── ruleChecker.js      # Gemini AI integration
│   ├── package.json
│   ├── .env.example
│   └── .env               # Your API key (create this)
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── App.css        # Component styles
│   │   ├── index.css      # Global design system
│   │   └── main.jsx       # React entry point
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── README.md
└── .gitignore
```

## 🎨 Design Features

- **Dark Mode First**: Beautiful dark theme optimized for extended use
- **Glassmorphism**: Modern frosted glass effect on cards
- **Smooth Animations**: Micro-interactions enhance user experience
- **Gradient Accents**: Premium color scheme with purple/indigo gradients
- **Responsive Design**: Adapts perfectly to any screen size

## 🔧 Troubleshooting

### Backend won't start
- Make sure you created the `.env` file in the `backend` folder
- Verify your Gemini API key is correct
- Check that port 3001 isn't already in use

### Frontend can't connect to backend
- Ensure the backend is running on port 3001
- Check browser console for CORS errors
- Verify the API_URL in `App.jsx` is `http://localhost:3001`

### API key error
- Get a free key from https://aistudio.google.com/app/apikey
- Make sure there are no extra spaces in your `.env` file
- The key should look like: `GEMINI_API_KEY=AIzaSy...`

### PDF upload fails
- Check file is actually a PDF (not renamed)
- Ensure file size is under 10MB
- Try a simpler PDF with clear text (not scanned images)

## 🚀 Deployment Tips

### Backend
- Deploy to platforms like Render, Railway, or Heroku
- Set environment variables in hosting platform
- Update CORS settings to allow your frontend domain

### Frontend
- Build for production: `npm run build`
- Deploy to Vercel, Netlify, or GitHub Pages
- Update `API_URL` in App.jsx to your backend URL

## 📝 Future Enhancements

- Support for more than 3 rules
- Batch processing of multiple PDFs
- Export results to JSON/CSV
- Save rule templates
- Document comparison mode
- Multi-language support

## 👨‍💻 Developer

Built by [Your Name] for the NIYAMR AI Developer Assignment

**Time to complete:** 48 hours

## 📄 License

MIT License - feel free to use this project for learning and development!

---

**Need help?** Check the troubleshooting section or create an issue in the repository.

🌟 If you found this helpful, please star the repository!
