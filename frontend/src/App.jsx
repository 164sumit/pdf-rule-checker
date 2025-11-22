import { useState } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://localhost:3001';

function App() {
    const [pdfFile, setPdfFile] = useState(null);
    const [rules, setRules] = useState(['', '', '']);
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            setPdfFile(file);
            setError(null);
        } else {
            setError('Please select a valid PDF file');
            setPdfFile(null);
        }
    };

    const handleRuleChange = (index, value) => {
        const newRules = [...rules];
        newRules[index] = value;
        setRules(newRules);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!pdfFile) {
            setError('Please upload a PDF file');
            return;
        }

        const filledRules = rules.filter(rule => rule.trim() !== '');
        if (filledRules.length === 0) {
            setError('Please enter at least one rule');
            return;
        }

        setLoading(true);
        setError(null);
        setResults(null);

        try {
            const formData = new FormData();
            formData.append('pdf', pdfFile);
            formData.append('rules', JSON.stringify(filledRules));

            const response = await axios.post(`${API_URL}/api/check-pdf`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            setResults(response.data);
        } catch (err) {
            console.error('Error:', err);
            setError(
                err.response?.data?.error ||
                err.response?.data?.message ||
                'Failed to check PDF. Please make sure the backend server is running.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app">
            <div className="container">
                <header className="header">
                    <h1>
                        <span className="gradient-text">NIYAMR AI</span>
                    </h1>
                    <p>PDF Rule Checker - Validate Documents with AI</p>
                </header>

                <div className="main-card">
                    <form onSubmit={handleSubmit}>
                        {/* Upload Section */}
                        <div className="upload-section">
                            <h2 className="section-title">1. Upload PDF Document</h2>
                            <label className={`file-upload-area ${pdfFile ? 'has-file' : ''}`}>
                                <input
                                    type="file"
                                    accept=".pdf"
                                    onChange={handleFileChange}
                                    style={{ display: 'none' }}
                                />
                                <div className="upload-icon">📄</div>
                                <div className="upload-text">
                                    {pdfFile ? 'PDF Uploaded!' : 'Click to upload PDF'}
                                </div>
                                {pdfFile && <div className="file-name">📎 {pdfFile.name}</div>}
                                <div className="upload-hint">
                                    Supports PDF files (2-10 pages recommended)
                                </div>
                            </label>
                        </div>

                        {/* Rules Section */}
                        <div className="rules-section">
                            <h2 className="section-title">2. Enter Rules to Check</h2>
                            <div className="rules-grid">
                                {rules.map((rule, index) => (
                                    <div key={index} className="rule-input-group">
                                        <input
                                            type="text"
                                            className="rule-input"
                                            placeholder={`Rule ${index + 1}: e.g., "Document must mention a date"`}
                                            value={rule}
                                            onChange={(e) => handleRuleChange(index, e.target.value)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="check-button"
                            disabled={loading}
                        >
                            <span className="button-content">
                                {loading ? (
                                    <>
                                        <span className="spinner"></span>
                                        Analyzing Document...
                                    </>
                                ) : (
                                    <>
                                        ✨ Check Document
                                    </>
                                )}
                            </span>
                        </button>

                        {/* Error Message */}
                        {error && (
                            <div className="error-message">
                                ⚠️ {error}
                            </div>
                        )}
                    </form>
                </div>

                {/* Results Section */}
                {results && (
                    <div className="results-section">
                        <div className="results-card">
                            <div className="results-header">
                                <h2>Analysis Results</h2>
                                <div className="results-meta">
                                    📁 {results.fileName} • {results.numPages} pages
                                </div>
                            </div>

                            <table className="results-table">
                                <thead>
                                    <tr>
                                        <th>Rule</th>
                                        <th>Status</th>
                                        <th>Evidence</th>
                                        <th>Reasoning</th>
                                        <th>Confidence</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {results.results.map((result, index) => (
                                        <tr key={index}>
                                            <td data-label="Rule">
                                                <div className="rule-text">{result.rule}</div>
                                            </td>
                                            <td data-label="Status">
                                                <span className={`status-badge ${result.status}`}>
                                                    <span className="status-icon">
                                                        {result.status === 'pass' ? '✓' : '✗'}
                                                    </span>
                                                    {result.status}
                                                </span>
                                            </td>
                                            <td data-label="Evidence">
                                                <div className="evidence-text">"{result.evidence}"</div>
                                            </td>
                                            <td data-label="Reasoning">
                                                <div className="reasoning-text">{result.reasoning}</div>
                                            </td>
                                            <td data-label="Confidence">
                                                <div className="confidence-bar">
                                                    <div className="confidence-progress">
                                                        <div
                                                            className="confidence-fill"
                                                            style={{ width: `${result.confidence}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="confidence-value">{result.confidence}%</span>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;
