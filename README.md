# 🤖 BluePeak AI Research Agent

**Person B's Deliverable: AI-Powered Market Intelligence System**

An automated research agent that uses web search + AI analysis to generate comprehensive market research reports for BluePeak Marketing.

---

## 🎯 What This Does

Takes a research question → Searches the web → Analyzes with AI → Returns a detailed report

**Example:**
```python
from main import research_market_intelligence

result = research_market_intelligence(
    "Who are the top competitors in B2B SaaS marketing?"
)

print(result['report'])  # Full markdown report
print(result['confidence_score'])  # 0.85
print(result['sources'])  # List of URLs
```

---

## 🆓 Free APIs Used

| Service | Purpose | Free Tier | Get Key |
|---------|---------|-----------|---------|
| **Brave Search** | Web search | 2,000/month | [brave.com/search/api](https://brave.com/search/api/) |
| **Groq AI** | Analysis (Llama 3.1) | 14,400/day | [console.groq.com](https://console.groq.com/) |

**Total Cost: $0** ✅

---

## 🚀 Quick Start (5 Minutes)

### Step 1: Install Python Dependencies

```bash
# Navigate to project folder
cd bluepeak-ai-brain

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install packages
pip install -r requirements.txt
```

### Step 2: Get Your Free API Keys

**A) Brave Search API (Free)**
1. Go to https://brave.com/search/api/
2. Click "Get Started"
3. Sign up (no credit card needed)
4. Create API key
5. Copy your key (starts with `BSA...`)

**B) Groq API (Free)**
1. Go to https://console.groq.com/
2. Sign up with Google/GitHub
3. Go to "API Keys"
4. Create new key
5. Copy your key (starts with `gsk_...`)

### Step 3: Create `.env` File

```bash
# Copy the example file
copy .env.example .env

# Open .env and add your keys:
BRAVE_API_KEY=BSAxxxxxxxxxxxxx
GROQ_API_KEY=gsk_xxxxxxxxxxxxx
```

⚠️ **IMPORTANT**: Never commit your `.env` file to GitHub!

### Step 4: Test Your Setup

```bash
python test_setup.py
```

You should see:
```
✅ BRAVE_API_KEY found
✅ GROQ_API_KEY found
✅ Brave Search working!
✅ Groq AI working!
🎉 ALL TESTS PASSED!
```

### Step 5: Run a Demo

```bash
python main.py
```

This will run a full research demo and show you the output!

---

## 📁 Project Structure

```
bluepeak-ai-brain/
│
├── main.py                    # ⭐ Main function for Person C
├── research_agent.py          # Orchestrates search + AI
├── search_engine.py           # Brave Search wrapper
├── ai_analyzer.py             # Groq AI wrapper
│
├── test_setup.py              # Quick setup test
├── requirements.txt           # Python dependencies
├── .env.example               # Template for API keys
├── .env                       # YOUR API keys (not in git)
├── .gitignore                 # Protects your API keys
│
└── README.md                  # This file
```

---

## 🔌 Integration Guide for Person C

### What Person C Needs

**1. Import the function:**
```python
from main import research_market_intelligence
```

**2. Call it with a question:**
```python
result = research_market_intelligence(
    "What are the latest trends in digital marketing?"
)
```

**3. Use the result:**
```python
{
    "question": "What are the latest trends...",
    "report": "# Market Research Report\n\n## Executive Summary...",
    "sources": ["https://...", "https://..."],
    "num_sources_analyzed": 18,
    "confidence_score": 0.85,
    "timestamp": "2025-11-08T12:00:00",
    "status": "success"
}
```

### Response Format

| Field | Type | Description |
|-------|------|-------------|
| `question` | string | Original research question |
| `report` | string | Full markdown-formatted report |
| `sources` | list | URLs used in research |
| `num_sources_analyzed` | int | Number of unique sources |
| `confidence_score` | float | 0.0-1.0 confidence rating |
| `timestamp` | string | ISO format timestamp |
| `status` | string | "success" or "error" |

### Error Handling

```python
result = research_market_intelligence(question)

if result['status'] == 'success':
    # Use the report
    report = result['report']
    sources = result['sources']
else:
    # Handle error
    error_msg = result.get('error_message', 'Unknown error')
    print(f"Research failed: {error_msg}")
```

### Performance

- **Average response time**: 10-20 seconds
- **API calls per request**:
  - 3 Brave searches
  - 1 Groq AI analysis
- **Rate limits**:
  - Brave: 2,000/month
  - Groq: 14,400/day (30/min)

### Environment Variables Person C Needs

Person C must set these in their backend:

```bash
BRAVE_API_KEY=your_brave_key
GROQ_API_KEY=your_groq_key
```

---

## 🧪 Testing

### Test Individual Components

**Test Search Engine:**
```bash
python search_engine.py
```

**Test AI Analyzer:**
```bash
python ai_analyzer.py
```

**Test Full Agent:**
```bash
python research_agent.py
```

### Test Different Questions

```python
from main import research_market_intelligence

questions = [
    "Who are the top competitors in B2B SaaS marketing?",
    "What are the latest digital marketing trends in 2024?",
    "Which industries should BluePeak Marketing target?",
]

for q in questions:
    result = research_market_intelligence(q)
    print(f"Question: {q}")
    print(f"Confidence: {result['confidence_score']}")
    print(f"Sources: {result['num_sources_analyzed']}\n")
```

---

## 📊 Sample Output

**Input:**
```
"Who are the top 3 competitors in B2B SaaS email marketing?"
```

**Output:**
```markdown
# Market Research Report

## Executive Summary
The B2B SaaS email marketing space is dominated by established players
like HubSpot, Mailchimp, and ActiveCampaign, with emerging AI-powered
solutions gaining traction...

## Key Competitors

### 1. HubSpot
- **Value Proposition**: All-in-one marketing automation
- **Key Strategies**: Freemium model, extensive content marketing
- **Market Position**: Industry leader with 194,000+ customers

### 2. Mailchimp
- **Value Proposition**: Easy-to-use email marketing platform
- **Key Strategies**: Self-service model, integrations ecosystem
- **Market Position**: 13 million users worldwide

### 3. ActiveCampaign
- **Value Proposition**: Advanced automation for SMBs
- **Key Strategies**: Customer experience automation focus
- **Market Position**: 185,000+ customers in 170 countries

## Market Trends
1. **AI-Powered Personalization**: Competitors investing heavily in AI
2. **Integration Ecosystems**: Focus on seamless tool integration
3. **Customer Data Platforms**: Moving beyond basic email marketing

## Competitive Insights
- Freemium models dominate customer acquisition
- Content marketing is primary channel (blogs, webinars)
- Strong emphasis on customer success and support

## Strategic Recommendations
1. **Differentiate on AI**: Position as AI-first marketing agency
2. **Vertical Specialization**: Focus on specific SaaS verticals
3. **Outcome-Based Pricing**: Differentiate from competitors
4. **Partner Ecosystem**: Build integrations with leading tools
5. **Thought Leadership**: Invest in content marketing

## Sources
1. https://www.hubspot.com/marketing-statistics
2. https://mailchimp.com/resources/
...
```

---

## 🔧 Troubleshooting

### "Module not found" errors

```bash
# Make sure virtual environment is activated
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux

# Reinstall
pip install -r requirements.txt
```

### "API key not found"

- Check `.env` file exists (not `.env.example`)
- No spaces around `=` sign
- Keys should NOT be in quotes
- File should be in same directory as code

### "Rate limit exceeded"

- **Brave**: You hit 2,000/month limit
  - Wait until next month OR upgrade plan
- **Groq**: You hit 30/minute limit
  - Wait 1 minute and retry

### "No results found"

- Check internet connection
- Verify API keys are valid
- Try a different search query
- Check Brave Search dashboard for quota

### Search works but AI fails

- Verify Groq API key is correct
- Check Groq dashboard for quota
- Try running `python ai_analyzer.py` separately

---

## 🎯 What Person B Delivers to Person C

### Files to Share:
1. ✅ `main.py` - Main integration function
2. ✅ `research_agent.py` - Core logic
3. ✅ `search_engine.py` - Search wrapper
4. ✅ `ai_analyzer.py` - AI wrapper
5. ✅ `requirements.txt` - Dependencies
6. ✅ `.env.example` - Environment template
7. ✅ `README.md` - This documentation

### Information to Provide:

**API Keys Needed:**
- `BRAVE_API_KEY` - Get from brave.com/search/api
- `GROQ_API_KEY` - Get from console.groq.com

**Function Signature:**
```python
research_market_intelligence(question: str) -> dict
```

**Response Time:**
- Average: 10-20 seconds
- Can vary based on query complexity

**Rate Limits:**
- Brave: 2,000 searches/month
- Groq: 14,400 requests/day

**Error Handling:**
- Always check `result['status']`
- Returns 'success' or 'error'
- Error details in `result['error_message']`

---

## 💡 Tips for Person C

### 1. Caching Results

Consider caching results to save API calls:

```python
# Pseudo-code for Person C's backend
cache = {}

def get_research(question):
    if question in cache:
        return cache[question]

    result = research_market_intelligence(question)
    cache[question] = result
    return result
```

### 2. Background Processing

Since research takes 10-20 seconds, run it in background:

```python
# Person C's backend might do:
# 1. Receive question from frontend
# 2. Start background job
# 3. Return job_id to frontend
# 4. Frontend polls for results
# 5. When ready, return the report
```

### 3. Error Retry Logic

```python
from time import sleep

def research_with_retry(question, max_retries=3):
    for attempt in range(max_retries):
        result = research_market_intelligence(question)

        if result['status'] == 'success':
            return result

        if attempt < max_retries - 1:
            sleep(2 ** attempt)  # Exponential backoff

    return result  # Return last attempt
```

---

## 🎓 Understanding the Code

### How It Works

1. **User asks a question** → `main.py`
2. **Agent generates 3 search queries** → `research_agent.py`
3. **Searches web for each query** → `search_engine.py` (Brave API)
4. **Collects and deduplicates results** → `research_agent.py`
5. **AI analyzes all sources** → `ai_analyzer.py` (Groq API)
6. **Returns formatted report** → `main.py`

### Code Flow Diagram

```
main.py (research_market_intelligence)
    ↓
research_agent.py (ResearchAgent.research)
    ↓
    ├─→ _generate_search_queries()
    │       ↓
    ├─→ search_engine.py (BraveSearchEngine.search) ×3
    │       ↓
    ├─→ _deduplicate_results()
    │       ↓
    ├─→ ai_analyzer.py (GroqAnalyzer.analyze_competitors)
    │       ↓
    └─→ _calculate_confidence()
            ↓
        return result dict
```

---

## 🚀 Next Steps

### For Person B (You):
1. ✅ Get your API keys
2. ✅ Run `test_setup.py` to verify
3. ✅ Run `main.py` to see a demo
4. ✅ Test with different questions
5. ✅ Share code with Person C

### For Person C:
1. Copy this entire folder to their backend
2. Install requirements: `pip install -r requirements.txt`
3. Set environment variables (`.env` file)
4. Import: `from main import research_market_intelligence`
5. Integrate into their API endpoints

### For Person A:
- Wait for Person C to create the API
- Person A will call Person C's backend
- Person C's backend calls your function
- Results flow back to frontend

---

## 📞 Questions?

If Person C has integration questions, they should ask about:
- API endpoint design (Person C's job)
- Database storage (Person C's job)
- Frontend display (Person A's job)

Your job (Person B) is done when `research_market_intelligence()` works! 🎉

---

## 📝 License

MIT - Built for BluePeak Marketing Hackathon

---

**Built with ❤️ using 100% Free APIs**
- Brave Search (Free)
- Groq AI (Free)
- Python (Free)

**Total Cost: $0** 💰
