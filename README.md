# BFHL REST API Project

## Description
This project implements a public REST API for the BFHL qualifier exam. It provides a health check endpoint and a multi-purpose data processing endpoint including AI integration.

## API Endpoints

### 1. GET /health
**Purpose**: ongoing health check of the API.

**Request**:
\`\`\`bash
curl https://<your-deployment-url>/health
\`\`\`

**Response (200 OK)**:
\`\`\`json
{
  "is_success": true,
  "official_email": "REPLACE_WITH_MY_CHITKARA_EMAIL"
}
\`\`\`

### 2. POST /bfhl
**Purpose**: Process data based on input key.
**Headers**: `Content-Type: application/json`

#### Valid Input Keys (Send ONLY ONE):

1. **fibonacci** (integer): Returns first N Fibonacci numbers.
   - Input: `{ "fibonacci": 7 }`
   - Output: `{ "is_success": true, "official_email": "...", "data": [0,1,1,2,3,5,8] }`

2. **prime** (integer array): Filters prime numbers.
   - Input: `{ "prime": [2,4,7,9,11] }`
   - Output: `{ "is_success": true, "official_email": "...", "data": [2,7,11] }`

3. **lcm** (integer array): Computes LCM.
   - Input: `{ "lcm": [12,18,24] }`
   - Output: `{ "is_success": true, "official_email": "...", "data": 72 }`

4. **hcf** (integer array): Computes HCF.
   - Input: `{ "hcf": [24,36,60] }`
   - Output: `{ "is_success": true, "official_email": "...", "data": 12 }`

5. **AI** (string): Asks an AI a question (One word answer).
   - Input: `{ "AI": "What is the capital of Maharashtra?" }`
   - Output: `{ "is_success": true, "official_email": "...", "data": "Mumbai" }`

## Deployment
1. **Platform**: Render / Railway / Vercel.
2. **Environment Variables**:
   - `PORT`: (Optional, default 3000)
   - `GEMINI_KEY`: (Required for AI endpoint) - Get from Google AI Studio.
3. **Build Command**: `npm install`
4. **Start Command**: `node server.js`
