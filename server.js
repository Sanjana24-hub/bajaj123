const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

const OFFICIAL_EMAIL = "bhuwank4771.be23@chitkara.edu.in";

// --- Helper Functions ---

// 1. Fibonacci: Returns first n Fibonacci numbers
const getFibonacci = (n) => {
    if (n < 0) return []; // Should be handled by validation, but safe return
    if (n === 0) return []; // Instructions say "first N... starting from 0". If N=1 -> [0]. N=0 -> [].
    // Example: n=7 -> [0, 1, 1, 2, 3, 5, 8]
    if (n === 1) return [0];
    const seq = [0, 1];
    while (seq.length < n) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
};

// 2. Prime: Filter primes from array
const isPrime = (num) => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
};

// 3. LCM: LCM of array
const gcd = (a, b) => (!b ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);
const getLCM = (arr) => {
    if (arr.length === 0) return 0; // Or null? Example shows non-empty.
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = lcm(result, arr[i]);
    }
    return result;
};

// 4. HCF (GCD): HCF of array
const getHCF = (arr) => {
    if (arr.length === 0) return 0;
    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = gcd(result, arr[i]);
    }
    return result;
};

// --- Endpoints ---

// GET /health
app.get('/health', (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL
    });
});

// POST /bfhl
app.post('/bfhl', async (req, res) => {
    try {
        const body = req.body;
        const keys = Object.keys(body);

        // Rule: Exactly one key
        if (keys.length !== 1) {
            return res.status(400).json({
                is_success: false,
                official_email: OFFICIAL_EMAIL,
                error: "Request body must contain exactly one key."
            });
        }

        const key = keys[0];
        const value = body[key];
        let resultData = null;

        // Validation & Logic based on key
        switch (key) {
            case 'fibonacci':
                if (!Number.isInteger(value) || value < 0) {
                    return res.status(422).json({ is_success: false, official_email: OFFICIAL_EMAIL, error: "Invalid input. 'fibonacci' expects a non-negative integer." });
                }
                resultData = getFibonacci(value);
                break;

            case 'prime':
                if (!Array.isArray(value) || !value.every(Number.isInteger)) {
                    return res.status(422).json({ is_success: false, official_email: OFFICIAL_EMAIL, error: "Invalid input. 'prime' expects an array of integers." });
                }
                resultData = value.filter(isPrime);
                break;

            case 'lcm':
                if (!Array.isArray(value) || !value.every(Number.isInteger)) {
                    return res.status(422).json({ is_success: false, official_email: OFFICIAL_EMAIL, error: "Invalid input. 'lcm' expects an array of integers." });
                }
                resultData = getLCM(value);
                break;

            case 'hcf':
                if (!Array.isArray(value) || !value.every(Number.isInteger)) {
                    return res.status(422).json({ is_success: false, official_email: OFFICIAL_EMAIL, error: "Invalid input. 'hcf' expects an array of integers." });
                }
                resultData = getHCF(value);
                break;

            case 'AI':
                if (typeof value !== 'string') {
                    return res.status(422).json({ is_success: false, official_email: OFFICIAL_EMAIL, error: "Invalid input. 'AI' expects a string." });
                }

                try {
                    const apiKey = process.env.GEMINI_KEY;
                    if (!apiKey) {
                        throw new Error("Gemini API key not found.");
                    }

                    const prompt = `Answer in ONE WORD ONLY: ${value}`;
                    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

                    const response = await axios.post(apiUrl, {
                        contents: [{ parts: [{ text: prompt }] }]
                    });

                    // Extract text (graceful fallback)
                    const text = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
                    resultData = text ? text.trim().split(/\s+/)[0] : "Error"; // Ensure one word

                } catch (aiError) {
                    console.error("AI Error:", aiError.message);
                    // "If AI fails, return graceful error JSON" -> Using the standard error structure defined globally?
                    // OR return is_success: true but data indicates error?
                    // "If AI fails, return graceful error JSON" suggests is_success: false.
                    // But maybe we should just return a generic error message in data? 
                    // Re-reading: "If AI fails, return graceful error JSON". 
                    // I will return the 422 or 500 equivalent but with proper error message.
                    return res.status(500).json({
                        is_success: false,
                        official_email: OFFICIAL_EMAIL,
                        error: "AI service unavailable or failed."
                    });
                }
                break;

            default:
                // Rule: If invalid input (meaning unknown key here) -> 422? Or 400?
                // Instructions: "If invalid input input -> return HTTP 422 error."
                // "If more than one key is sent -> return HTTP 400 error."
                // Unknown key implies the inputs provided don't match expected schema.
                return res.status(422).json({
                    is_success: false,
                    official_email: OFFICIAL_EMAIL,
                    error: "Invalid input key."
                });
        }

        // Success Response
        res.json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: resultData
        });

    } catch (error) {
        console.error("Server Error:", error);
        res.status(500).json({
            is_success: false,
            official_email: OFFICIAL_EMAIL,
            error: "Internal Server Error"
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
