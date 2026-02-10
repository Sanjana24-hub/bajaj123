const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testEndpoint(name, url, method = 'GET', data = null) {
    try {
        console.log(`\n--- Testing ${name} ---`);
        let response;
        if (method === 'GET') {
            response = await axios.get(url);
        } else {
            response = await axios.post(url, data);
        }
        console.log('Status:', response.status);
        console.log('Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error:', error.response ? error.response.data : error.message);
    }
}

async function runTests() {
    // 1. Health
    await testEndpoint('Health Check', `${BASE_URL}/health`);

    // 2. Fibonacci
    await testEndpoint('Fibonacci (BFHL)', `${BASE_URL}/bfhl`, 'POST', { fibonacci: 7 });

    // 3. Prime
    await testEndpoint('Prime Numbers (BFHL)', `${BASE_URL}/bfhl`, 'POST', { prime: [1, 2, 3, 4, 5, 6, 7] });

    // 4. LCM
    await testEndpoint('LCM (BFHL)', `${BASE_URL}/bfhl`, 'POST', { lcm: [12, 18] });

    // 5. AI
    console.log('\n--- Testing AI (Might take a few seconds) ---');
    try {
        await testEndpoint('AI Check (BFHL)', `${BASE_URL}/bfhl`, 'POST', { AI: "What is the capital of India?" });
    } catch (e) {
        console.log("AI check failed. Likely rate limit (429). Wait 60s and try again.");
    }
}

runTests();
