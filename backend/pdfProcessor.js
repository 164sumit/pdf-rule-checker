import pdfParse from 'pdf-parse';

/**
 * Extract text content from a PDF file buffer
 * @param {Buffer} pdfBuffer - The PDF file buffer
 * @returns {Promise<Object>} - Object containing text and page information
 */
export async function extractTextFromPDF(pdfBuffer) {
  try {
    const data = await pdfParse(pdfBuffer);
    
    return {
      text: data.text,
      numPages: data.numpages,
      info: data.info,
      success: true
    };
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    throw new Error('Failed to extract text from PDF: ' + error.message);
  }
}

/**
 * Preprocess the extracted text for better LLM processing
 * @param {string} text - Raw extracted text
 * @returns {string} - Cleaned text
 */
export function preprocessText(text) {
  // Remove excessive whitespace and normalize line breaks
  return text
    .replace(/\s+/g, ' ')
    .replace(/\n+/g, '\n')
    .trim();
}
