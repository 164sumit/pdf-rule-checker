import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import { extractTextFromPDF, preprocessText } from './pdfProcessor.js';
import { checkAllRules } from './ruleChecker.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer for file upload (store in memory)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed'));
        }
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    console.log(process.env.GEMINI_API_KEY);
    res.json({ status: 'ok', message: 'PDF Rule Checker API is running' });
});

// Main endpoint: Check PDF against rules
app.post('/api/check-pdf', upload.single('pdf'), async (req, res) => {
    try {
        // Validate file upload
        if (!req.file) {
            return res.status(400).json({ error: 'No PDF file uploaded' });
        }

        // Validate rules
        const { rules } = req.body;
        if (!rules) {
            return res.status(400).json({ error: 'No rules provided' });
        }

        // Parse rules (expecting JSON array)
        let rulesArray;
        try {
            rulesArray = typeof rules === 'string' ? JSON.parse(rules) : rules;
        } catch (error) {
            return res.status(400).json({ error: 'Invalid rules format' });
        }

        if (!Array.isArray(rulesArray) || rulesArray.length === 0) {
            return res.status(400).json({ error: 'Rules must be a non-empty array' });
        }

        if (rulesArray.length > 10) {
            return res.status(400).json({ error: 'Maximum 10 rules allowed' });
        }

        // Check for API key
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: 'Server configuration error: GEMINI_API_KEY not set',
                message: 'Please configure your Gemini API key in the .env file'
            });
        }

        console.log(`Processing PDF: ${req.file.originalname} (${req.file.size} bytes)`);
        console.log(`Rules to check: ${rulesArray.length}`);

        // Extract text from PDF
        const pdfData = await extractTextFromPDF(req.file.buffer);
        const cleanedText = preprocessText(pdfData.text);

        console.log(`Extracted ${cleanedText.length} characters from ${pdfData.numPages} pages`);

        // Check all rules using Gemini AI
        const results = await checkAllRules(cleanedText, rulesArray);

        // Return results
        res.json({
            success: true,
            fileName: req.file.originalname,
            numPages: pdfData.numPages,
            results: results
        });

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            error: 'Failed to process PDF',
            message: error.message
        });
    }
});

// Error handling middleware
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ error: 'File size too large. Maximum 10MB allowed.' });
        }
        return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: error.message });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 PDF Rule Checker API running on http://localhost:${PORT}`);
    console.log(`📝 API endpoint: POST http://localhost:${PORT}/api/check-pdf`);

    if (!process.env.GEMINI_API_KEY) {
        console.warn('⚠️  WARNING: GEMINI_API_KEY not found in environment variables!');
        console.warn('   Please create a .env file and add your API key.');
        console.warn('   Get your free key at: https://aistudio.google.com/app/apikey');
    } else {
        console.log('✅ Gemini API key configured');
    }
});
