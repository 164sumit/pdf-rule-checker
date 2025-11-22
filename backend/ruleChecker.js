/**
 * Check a single rule against the document text using Gemini AI
 * @param {string} documentText - The extracted text from the PDF
 * @param {string} rule - The rule to check
 * @returns {Promise<Object>} - Result with status, evidence, reasoning, and confidence
 */
export async function checkRule(documentText, rule) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            throw new Error('GEMINI_API_KEY not configured');
        }

        const prompt = `You are a document compliance checker. Analyze the following document text and determine if it satisfies the given rule.

DOCUMENT TEXT:
${documentText}

RULE TO CHECK:
${rule}

You must respond ONLY with a valid JSON object in this exact format (no markdown, no code blocks, just raw JSON):
{
  "status": "pass" or "fail",
  "evidence": "A single short sentence from the document that supports your decision, or explain what's missing",
  "reasoning": "Brief explanation of why the rule passed or failed",
  "confidence": a number between 0 and 100
}

Important:
- "status" must be exactly "pass" or "fail" (lowercase)
- "evidence" should be a direct quote from the document if rule passes, or explanation of what's missing if it fails
- "reasoning" should be concise (1-2 sentences)
- "confidence" should reflect how certain you are (0-100, where 100 is absolutely certain)
- Return ONLY the JSON object, nothing else`;

        // Use direct HTTP request instead of SDK (matching the working curl command)
        const response = await fetch(
            'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-goog-api-key': apiKey
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }]
                })
            }
        );

        if (!response.ok) {
            const errorData = await response.text();
            console.error('API Error:', errorData);
            throw new Error(`API request failed: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        const text = data.candidates[0].content.parts[0].text;

        // Parse the JSON response
        let parsedResult;
        try {
            // Try to extract JSON from the response (in case the model adds markdown formatting)
            const jsonMatch = text.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                parsedResult = JSON.parse(jsonMatch[0]);
            } else {
                parsedResult = JSON.parse(text);
            }
        } catch (parseError) {
            console.error('Failed to parse LLM response:', text);
            throw new Error('LLM returned invalid JSON format');
        }

        // Validate the response structure
        if (!parsedResult.status || !parsedResult.evidence || !parsedResult.reasoning || parsedResult.confidence === undefined) {
            throw new Error('LLM response missing required fields');
        }

        // Normalize status to lowercase
        parsedResult.status = parsedResult.status.toLowerCase();

        // Ensure confidence is a number between 0-100
        parsedResult.confidence = Math.min(100, Math.max(0, parseInt(parsedResult.confidence)));

        return {
            rule: rule,
            ...parsedResult
        };

    } catch (error) {
        console.error('Error checking rule:', error);

        // Return a fallback response in case of error
        return {
            rule: rule,
            status: 'fail',
            evidence: 'Error processing rule',
            reasoning: `An error occurred: ${error.message}`,
            confidence: 0
        };
    }
}

/**
 * Check multiple rules against the document
 * @param {string} documentText - The extracted text from the PDF
 * @param {Array<string>} rules - Array of rules to check
 * @returns {Promise<Array<Object>>} - Array of results for each rule
 */
export async function checkAllRules(documentText, rules) {
    const results = [];

    // Process rules sequentially to avoid rate limiting
    for (const rule of rules) {
        if (rule && rule.trim()) {
            const result = await checkRule(documentText, rule.trim());
            results.push(result);

            // Small delay to avoid rate limiting (optional but safe)
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    return results;
}
