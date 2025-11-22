# Sample Document Test Rules

## How to Create the PDF

1. Open `sample-document.html` in your browser (Chrome, Firefox, Edge)
2. Press `Ctrl + P` (or `Cmd + P` on Mac)
3. Select "Save as PDF" as the destination
4. Save it as `sample-document.pdf` in this folder

## Rules to Test (These SHOULD PASS ✅)

When testing the sample document, use these 3 rules that are designed to PASS:

### Rule 1:
```
The document must mention a date
```
**Expected Result:** ✅ PASS  
**Why:** The document contains multiple dates (November 22, 2024, December 15, 2024, etc.)

### Rule 2:
```
The document must have a purpose section
```
**Expected Result:** ✅ PASS  
**Why:** Section 1 is specifically titled "Purpose"

### Rule 3:
```
The document must define at least one term
```
**Expected Result:** ✅ PASS  
**Why:** Section 6 "Glossary of Terms" defines API, SSL/TLS, CSV, and QA

---

## Alternative Rules to Test (Mixed Results)

### Rule 4 (Should PASS):
```
The document must mention who is responsible
```
**Expected Result:** ✅ PASS  
**Why:** Section 2 lists stakeholders with specific responsibilities

### Rule 5 (Should PASS):
```
The document must list requirements
```
**Expected Result:** ✅ PASS  
**Why:** Section 3 contains a table of functional requirements

### Rule 6 (Should FAIL):
```
The document must include a risk assessment section
```
**Expected Result:** ❌ FAIL  
**Why:** There is no risk assessment section in this document

---

## How to Test in the Application

1. **Open the application:** http://localhost:5173
2. **Upload the PDF:** Click the upload area and select `sample-document.pdf`
3. **Enter the rules:** Copy and paste any 3 rules from above into the input fields
4. **Click "Check Document"**
5. **Review results:** The AI will analyze and provide pass/fail status with evidence

## Expected Output Example

```json
{
  "rule": "The document must mention a date",
  "status": "pass",
  "evidence": "Document dated November 22, 2024",
  "reasoning": "Multiple dates are present including November 22, 2024, December 15, 2024, and March 15, 2025",
  "confidence": 98
}
```

---

## Tips for Creating Your Own Test Documents

- **Include clear dates** to test date-related rules
- **Add a purpose/objective section** for purpose-checking rules
- **Define key terms** in a glossary for terminology rules
- **List stakeholders or team members** for responsibility rules
- **Include requirements or specifications** for requirement-checking rules

---

## Note About API Key

⚠️ **Remember:** You need to add your Gemini API key to `backend/.env` for the rule checking to work!

```
GEMINI_API_KEY=your_actual_key_here
PORT=3001
```

Get your free key at: https://aistudio.google.com/app/apikey
