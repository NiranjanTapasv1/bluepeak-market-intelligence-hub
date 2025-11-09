# 📨 For Person C: Integration Guide

Hey Person C! 👋

This is Person B's AI Research Agent. Here's everything you need to integrate it into your backend.

---

## ⚡ Quick Integration (3 Steps)

### 1️⃣ Copy Files to Your Backend

Copy this entire `bluepeak-ai-brain` folder into your backend project.

### 2️⃣ Install Dependencies

```bash
pip install -r bluepeak-ai-brain/requirements.txt
```

### 3️⃣ Set Environment Variables

Add to your backend's `.env`:

```bash
BRAVE_API_KEY=your_brave_key_here
GROQ_API_KEY=your_groq_key_here
```

---

## 🔌 How to Use It

### Import the Function

```python
from bluepeak-ai-brain.main import research_market_intelligence
```

### Call It

```python
# When user submits a research question
result = research_market_intelligence(question)
```

### Use the Response

```python
{
    "question": "original question",
    "report": "# Full markdown report...",
    "sources": ["https://url1.com", "https://url2.com"],
    "num_sources_analyzed": 18,
    "confidence_score": 0.85,
    "timestamp": "2025-11-08T12:00:00.000000",
    "status": "success"  # or "error"
}
```

---

## 🏗️ Example Backend Integration

### Option A: Synchronous (Simple)

```python
from flask import Flask, request, jsonify
from bluepeak-ai-brain.main import research_market_intelligence

app = Flask(__name__)

@app.route('/api/research', methods=['POST'])
def research():
    data = request.json
    question = data.get('question')

    if not question:
        return jsonify({'error': 'Question required'}), 400

    # Call Person B's function
    result = research_market_intelligence(question)

    if result['status'] == 'success':
        return jsonify(result), 200
    else:
        return jsonify({'error': result.get('error_message')}), 500
```

### Option B: Asynchronous (Recommended)

Since research takes 10-20 seconds, use background jobs:

```python
from flask import Flask, request, jsonify
from celery import Celery
from bluepeak-ai-brain.main import research_market_intelligence

app = Flask(__name__)
celery = Celery('tasks', broker='redis://localhost:6379')

@celery.task
def run_research_task(question):
    """Background task"""
    result = research_market_intelligence(question)
    # Save to database
    save_to_db(result)
    return result

@app.route('/api/research', methods=['POST'])
def start_research():
    data = request.json
    question = data.get('question')

    # Start background job
    task = run_research_task.delay(question)

    return jsonify({
        'job_id': task.id,
        'status': 'processing'
    }), 202

@app.route('/api/research/<job_id>', methods=['GET'])
def get_research_result(job_id):
    """Poll for results"""
    task = run_research_task.AsyncResult(job_id)

    if task.ready():
        result = task.get()
        return jsonify(result), 200
    else:
        return jsonify({'status': 'processing'}), 202
```

---

## 📊 Database Schema Suggestion

```sql
CREATE TABLE research_reports (
    id SERIAL PRIMARY KEY,
    question TEXT NOT NULL,
    report TEXT NOT NULL,
    sources JSONB,
    confidence_score FLOAT,
    num_sources_analyzed INT,
    created_at TIMESTAMP DEFAULT NOW(),
    user_id INT REFERENCES users(id)
);
```

Store the result:

```python
def save_research_to_db(result, user_id):
    query = """
        INSERT INTO research_reports
        (question, report, sources, confidence_score, num_sources_analyzed, user_id)
        VALUES (%s, %s, %s, %s, %s, %s)
        RETURNING id
    """
    cursor.execute(query, (
        result['question'],
        result['report'],
        json.dumps(result['sources']),
        result['confidence_score'],
        result['num_sources_analyzed'],
        user_id
    ))
```

---

## 🚨 Error Handling

### Always Check Status

```python
result = research_market_intelligence(question)

if result['status'] == 'success':
    # Success path
    report = result['report']
    sources = result['sources']
else:
    # Error path
    error = result.get('error_message', 'Unknown error')
    # Log error, notify user, etc.
```

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| API key not found | Missing .env | Add BRAVE_API_KEY and GROQ_API_KEY |
| Rate limit exceeded | Too many requests | Implement caching or wait |
| No results found | Bad search query | Return fallback response |
| Timeout | Network issues | Implement retry logic |

### Retry Logic

```python
from time import sleep

def research_with_retry(question, max_retries=3):
    for attempt in range(max_retries):
        try:
            result = research_market_intelligence(question)

            if result['status'] == 'success':
                return result

            # If error, wait and retry
            if attempt < max_retries - 1:
                sleep(2 ** attempt)  # 1s, 2s, 4s

        except Exception as e:
            if attempt == max_retries - 1:
                raise
            sleep(2 ** attempt)

    return result
```

---

## ⚙️ API Endpoints You Should Create

### 1. Start Research (POST)

**Endpoint:** `POST /api/research`

**Request:**
```json
{
  "question": "What are the top competitors in B2B SaaS marketing?"
}
```

**Response:**
```json
{
  "job_id": "abc123",
  "status": "processing"
}
```

### 2. Get Research Status (GET)

**Endpoint:** `GET /api/research/{job_id}`

**Response (Processing):**
```json
{
  "job_id": "abc123",
  "status": "processing",
  "progress": 50
}
```

**Response (Complete):**
```json
{
  "job_id": "abc123",
  "status": "complete",
  "result": {
    "question": "...",
    "report": "# Full report...",
    "sources": [...],
    "confidence_score": 0.85
  }
}
```

### 3. Get Research History (GET)

**Endpoint:** `GET /api/research/history`

**Response:**
```json
{
  "reports": [
    {
      "id": 1,
      "question": "...",
      "created_at": "2025-11-08T12:00:00Z",
      "confidence_score": 0.85
    }
  ]
}
```

---

## 🎯 What You Need to Provide to Person A

### API Base URL
```
http://your-backend.com/api
```

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/research` | Start new research |
| GET | `/research/{id}` | Get research result |
| GET | `/research/history` | Get past research |

### CORS Configuration

Enable CORS for Person A's frontend domain:

```python
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=['http://localhost:3000'])  # Person A's frontend
```

### Response Format

Always return JSON:

```python
{
    "success": true,
    "data": { ... },
    "error": null
}
```

Or on error:

```python
{
    "success": false,
    "data": null,
    "error": "Error message here"
}
```

---

## 📈 Performance & Rate Limits

### Response Times
- **Average**: 10-20 seconds
- **Min**: 8 seconds (simple queries)
- **Max**: 30 seconds (complex queries)

### API Rate Limits

**Brave Search:**
- Free tier: 2,000 requests/month
- Each research uses 3 searches
- **Max research/month**: ~660

**Groq AI:**
- Free tier: 14,400 requests/day
- Each research uses 1 AI call
- **Max research/day**: 14,400

### Optimization Tips

1. **Cache Results**: Same question = same answer (for 24 hours)
2. **Limit User Requests**: 10 research/day per user
3. **Background Jobs**: Don't block API responses
4. **Rate Limit Endpoint**: 1 request/minute per IP

---

## 🧪 Testing Person B's Code

Before integrating, test it works:

```bash
cd bluepeak-ai-brain
python test_setup.py
```

Should see:
```
✅ BRAVE_API_KEY found
✅ GROQ_API_KEY found
✅ Brave Search working!
✅ Groq AI working!
🎉 ALL TESTS PASSED!
```

Then run a full demo:

```bash
python main.py
```

---

## 📦 Deployment Checklist

### Environment Variables
- [ ] `BRAVE_API_KEY` set in production
- [ ] `GROQ_API_KEY` set in production
- [ ] Both keys are valid and working

### Dependencies
- [ ] `requirements.txt` installed
- [ ] Python 3.8+ version
- [ ] `python-dotenv` for env variables

### Files Copied
- [ ] `main.py`
- [ ] `research_agent.py`
- [ ] `search_engine.py`
- [ ] `ai_analyzer.py`
- [ ] `requirements.txt`

### Testing
- [ ] Test endpoint returns 200
- [ ] Test with sample question
- [ ] Test error handling
- [ ] Test rate limiting

### CORS
- [ ] Enable for Person A's domain
- [ ] Allow POST, GET methods
- [ ] Allow JSON content-type

---

## 🐛 Troubleshooting

### Import Errors

```python
# If you get import errors, try:
import sys
sys.path.append('./bluepeak-ai-brain')

from main import research_market_intelligence
```

### Environment Variables Not Loading

```python
# Explicitly load .env
from dotenv import load_dotenv
load_dotenv('./bluepeak-ai-brain/.env')
```

### Slow Responses

```python
# Use async/background jobs
from celery import Celery

@celery.task
def run_research(question):
    return research_market_intelligence(question)
```

---

## 💬 Communication

### What to Tell Person A

**API Endpoint:**
```
POST http://your-backend.com/api/research
Body: { "question": "..." }
```

**Response Time:**
- 10-20 seconds average
- Show loading spinner

**Response Format:**
```json
{
  "success": true,
  "data": {
    "report": "markdown text",
    "sources": ["url1", "url2"],
    "confidence_score": 0.85
  }
}
```

**Error Format:**
```json
{
  "success": false,
  "error": "Error message"
}
```

### What to Tell Person B (Me)

If you have issues:
- "Import errors" → Share your project structure
- "API not working" → Share error logs
- "Response format questions" → Ask away!

---

## ✅ Integration Checklist

Before going live:

- [ ] Person B's code tested and working
- [ ] Environment variables configured
- [ ] API endpoints created
- [ ] Database schema set up
- [ ] Error handling implemented
- [ ] CORS configured for Person A
- [ ] Rate limiting added
- [ ] Background jobs working (if async)
- [ ] Tested end-to-end with Person A
- [ ] Production deployment successful

---

## 🎉 You're Done When...

1. ✅ Person A can call your API
2. ✅ Your API calls Person B's function
3. ✅ Results return to Person A's frontend
4. ✅ Error handling works
5. ✅ Everything is deployed

---

**Questions? Ask Person B (me)!** 🤖

Good luck with the integration! 🚀
