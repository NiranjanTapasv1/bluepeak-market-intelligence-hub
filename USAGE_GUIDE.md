# 📖 Usage Guide - BluePeak AI Research Agent

## 🚀 Quick Start

### **Option 1: Interactive Mode (Recommended)**

Run the simple research tool:

```bash
python run_research.py
```

You'll be prompted to enter your research question. The report will be displayed in a professional format.

---

### **Option 2: Command Line Mode**

Pass your question directly:

```bash
python run_research.py "Who are the top competitors in B2B SaaS marketing?"
```

---

### **Option 3: Use in Your Code (For Person C)**

```python
from main import research_market_intelligence

# Call the function
result = research_market_intelligence(
    "What are the latest trends in digital marketing?"
)

# Use the results
if result['status'] == 'success':
    print(result['report'])
    print(f"Confidence: {result['confidence_score']}")
    print(f"Sources: {result['sources']}")
```

---

## 📊 Professional Report Format

When you run the research, you'll see a beautifully formatted report:

```
╔══════════════════════════════════════════════════════════════════════════════╗
║                      BLUEPEAK MARKET RESEARCH REPORT                         ║
╚══════════════════════════════════════════════════════════════════════════════╝

┌──────────────────────────────────────────────────────────────────────────────┐
│                              REPORT SUMMARY                                  │
├──────────────────────────────────────────────────────────────────────────────┤
│ Question     : Who are the top competitors in B2B SaaS marketing?           │
│ Generated    : 2025-11-08T14:30:00                                          │
│ Confidence   : 90%                                                          │
│ Sources      : 22 unique sources                                            │
│ Quality      : High                                                         │
└──────────────────────────────────────────────────────────────────────────────┘


╔══════════════════════════════════════════════════════════════════════════════╗
║                            DETAILED ANALYSIS                                 ║
╚══════════════════════════════════════════════════════════════════════════════╝

================================================================================
  Market Research Report
================================================================================

────────────────────────────────────────────────────────────────────────────────
📌 EXECUTIVE SUMMARY
────────────────────────────────────────────────────────────────────────────────
  The B2B SaaS marketing landscape is dominated by...

────────────────────────────────────────────────────────────────────────────────
📌 KEY COMPETITORS
────────────────────────────────────────────────────────────────────────────────

  🔹 1. HubSpot
    • Value Proposition: All-in-one marketing automation
    • Key Strategies: Freemium model, content marketing
    ...
```

---

## 🎯 Example Questions to Try

### **Competitor Analysis:**
- "Who are the top 5 competitors in B2B SaaS marketing?"
- "What strategies is HubSpot using for customer acquisition?"
- "Compare the marketing approaches of Salesforce vs Marketo"

### **Market Trends:**
- "What are the latest trends in digital marketing for 2024?"
- "How is AI impacting B2B marketing strategies?"
- "What are the emerging tools in marketing automation?"

### **Industry Research:**
- "Which industries are best for B2B SaaS marketing expansion?"
- "What are the opportunities in fintech marketing?"
- "What is the market size for B2B content marketing services?"

### **Strategy Questions:**
- "What are the best practices for B2B content marketing?"
- "How can agencies differentiate in a crowded market?"
- "What pricing models are competitors using?"

---

## 📈 Understanding the Output

### **Report Structure:**

Every report includes these sections:

1. **Report Summary**
   - Original question
   - Timestamp
   - Confidence score (0-100%)
   - Number of sources analyzed
   - Quality rating

2. **Executive Summary**
   - 2-3 sentence overview of findings

3. **Key Competitors** (if applicable)
   - Top 3-5 competitors identified
   - Their value propositions
   - Key strategies

4. **Market Trends**
   - 2-3 major trends identified
   - Supporting evidence
   - Market implications

5. **Competitive Insights**
   - What's working in the market
   - Common strategies
   - Innovation patterns

6. **Strategic Recommendations**
   - 3-5 actionable recommendations
   - Based on research findings
   - Specific to BluePeak Marketing

7. **Sources Cited**
   - List of all URLs analyzed
   - Verifiable references

---

## 🔧 Response Format (For Person C)

The function returns a dictionary:

```python
{
    "question": "original question",
    "report": "Full markdown report...",
    "sources": ["url1", "url2", ...],
    "num_sources_analyzed": 22,
    "search_queries_used": ["query1", "query2", "query3"],
    "timestamp": "2025-11-08T14:30:00.123456",
    "confidence_score": 0.90,
    "status": "success"  # or "error"
}
```

---

## ⚡ Performance

- **Average response time**: 10-20 seconds
- **Sources analyzed**: 15-25 per query
- **Search queries**: 3 variations per question
- **Report length**: 2,000-4,000 characters
- **Confidence**: 70-95% (based on source quality)

---

## 💡 Tips for Best Results

### **Ask Specific Questions:**
❌ "Tell me about marketing"
✅ "What are the top 3 B2B SaaS marketing trends in 2024?"

### **Include Context:**
❌ "Who are competitors?"
✅ "Who are BluePeak's competitors in B2B SaaS marketing?"

### **Use Time Frames:**
❌ "What are the trends?"
✅ "What are the latest marketing trends in 2024?"

### **Be Clear About Scope:**
❌ "Research the market"
✅ "What is the market size for B2B content marketing services in North America?"

---

## 🔄 Error Handling

### **If Research Fails:**

1. **Check API Keys**
   - Ensure `BRAVE_API_KEY` is valid
   - Ensure `ANTHROPIC_API_KEY` is valid
   - Keys are in `.env` file

2. **Check Internet Connection**
   - Web search requires internet
   - API calls need connectivity

3. **Check Rate Limits**
   - Brave: 2,000 searches/month
   - Anthropic: Based on your credit

4. **Try Again**
   - Temporary API issues happen
   - Wait a minute and retry

---

## 📊 Confidence Score Explained

The confidence score indicates research quality:

- **90-100%**: Excellent (20+ sources, high consistency)
- **80-89%**: Very Good (15-20 sources, good consistency)
- **70-79%**: Good (10-15 sources, moderate consistency)
- **60-69%**: Fair (5-10 sources, limited data)
- **Below 60%**: Poor (< 5 sources, insufficient data)

---

## 🎓 For Person C: Integration Examples

### **Basic Integration:**

```python
from main import research_market_intelligence

def handle_research_request(user_question):
    result = research_market_intelligence(user_question)

    if result['status'] == 'success':
        # Save to database
        save_report_to_db(result)

        # Return to frontend
        return {
            'report': result['report'],
            'confidence': result['confidence_score'],
            'sources': result['sources']
        }
    else:
        return {'error': result['error_message']}
```

### **With Caching:**

```python
import hashlib
import json

cache = {}

def research_with_cache(question):
    # Create cache key
    key = hashlib.md5(question.encode()).hexdigest()

    # Check cache
    if key in cache:
        print("✅ Returning cached result")
        return cache[key]

    # Perform research
    result = research_market_intelligence(question)

    # Cache it
    cache[key] = result

    return result
```

### **Async/Background Jobs:**

```python
from celery import Celery

app = Celery('tasks', broker='redis://localhost:6379')

@app.task
def background_research(question):
    result = research_market_intelligence(question)
    # Save to database
    save_to_db(result)
    return result

# Use it
task = background_research.delay("What are B2B trends?")
```

---

## 📞 Need Help?

- Check `README.md` for setup instructions
- Check `FOR_PERSON_C.md` for integration details
- Run `python test_setup.py` to verify setup

---

**Happy Researching! 🚀**
