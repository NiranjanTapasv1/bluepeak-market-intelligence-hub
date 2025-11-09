# 🚀 Quick Start Guide - Person B

**Get your AI Research Agent running in 5 minutes!**

---

## Step 1: Get Free API Keys (5 minutes)

### A) Brave Search API

1. Go to: https://brave.com/search/api/
2. Click "Get Started"
3. Sign up (email + password)
4. Verify your email
5. Go to dashboard
6. Click "Create API Key"
7. Copy your key (starts with `BSA...`)

### B) Groq API

1. Go to: https://console.groq.com/
2. Click "Sign Up"
3. Sign in with Google/GitHub
4. Click "API Keys" in sidebar
5. Click "Create API Key"
6. Copy your key (starts with `gsk_...`)

---

## Step 2: Setup Project (2 minutes)

### Open Terminal and Run:

```bash
# Navigate to your project folder
cd "s:\Claude Hackathon\bluepeak-ai-brain"

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate

# Mac/Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

---

## Step 3: Add API Keys (1 minute)

### Create `.env` file

In the `bluepeak-ai-brain` folder, create a file named `.env` (not `.env.example`).

Add this content (replace with YOUR keys):

```
BRAVE_API_KEY=BSAxxxxxxxxxxxxxxxxx
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxx
```

**IMPORTANT:**
- No spaces around `=`
- No quotes around keys
- Save the file

---

## Step 4: Test It! (1 minute)

```bash
# Test your setup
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

---

## Step 5: Run Demo (1 minute)

```bash
# Run a full demo
python main.py
```

This will:
1. Search the web
2. Analyze results with AI
3. Generate a full report
4. Show you the output

---

## ✅ Success!

If you see a full market research report, **YOU'RE DONE!** 🎉

Your AI Research Agent is working!

---

## 🎯 Next Steps

### Share with Person C:

Give them these files:
1. The entire `bluepeak-ai-brain` folder
2. The `FOR_PERSON_C.md` guide
3. Your contact info for questions

### Test Different Questions:

Edit `main.py` line 94, change the question to:
- "What are digital marketing trends in 2024?"
- "Who are competitors in B2B SaaS?"
- "What industries should we target?"

Run `python main.py` again to test!

---

## 🆘 Troubleshooting

### "python not found"
- Install Python from https://www.python.org/
- Make sure Python is in your PATH

### "pip install failed"
- Try: `python -m pip install -r requirements.txt`
- Or: `pip3 install -r requirements.txt`

### "Module not found"
- Make sure venv is activated: `venv\Scripts\activate`
- Reinstall: `pip install -r requirements.txt`

### "API key not found"
- Check `.env` file exists (not `.env.example`)
- Check file is in same folder as code
- Check no typos in variable names

### "Rate limit exceeded"
- Wait a few minutes
- Check you didn't use all your free quota
- Verify keys are valid in Brave/Groq dashboards

---

## 📞 Need Help?

1. Check `README.md` for detailed docs
2. Check `FOR_PERSON_C.md` for integration help
3. Read error messages carefully
4. Ask your team for help

---

**You're all set! Good luck with the hackathon! 🚀**
