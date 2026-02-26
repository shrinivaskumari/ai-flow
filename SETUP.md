# 🚀 Pure AI Setup Guide

## What Makes This "Pure AI"?

Unlike traditional code analyzers that use static parsers (AST, regex), this project uses AI for EVERYTHING:

- ✅ Code analysis → AI understands your code
- ✅ Flowchart generation → AI creates the diagram
- ✅ Explanations → AI generates contextual insights
- ✅ Quiz questions → AI creates interview prep

## Step 1: Install Dependencies

```bash
cd drishya-code
npm install
```

## Step 2: Get Gemini API Key (REQUIRED)

This is a pure AI app - it won't work without AI!

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key

## Step 3: Configure Environment

Create `.env` file in `drishya-code` folder:

```bash
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

## Step 4: Run the App

```bash
npm run dev
```

Open `http://localhost:5173`

## 🎯 How Pure AI Works

### Traditional Approach:
```
Code → Parser → AST → Manual Rules → Flowchart
```

### Pure AI Approach:
```
Code → AI Analysis → AI Understanding → AI Generated Flowchart
```

## 🌟 AI Advantages

1. **Language Agnostic**: Works with ANY programming language
2. **Context Aware**: Understands code intent, not just syntax
3. **Natural Explanations**: Generates human-like explanations
4. **Cultural Adaptation**: Uses relevant Indian examples
5. **Adaptive Learning**: Adjusts to code complexity

## 🆓 Free Tier

Google Gemini free tier:
- 60 requests per minute
- No credit card required
- Perfect for hackathons and demos

## 🎬 Demo Flow

1. Load sample code (JavaScript, Python, Java, C++)
2. Click "AI se Flowchart Banao"
3. Watch AI analyze and generate flowchart
4. Click any element for AI explanation
5. Try Viva Mode for AI-generated questions

## 🐛 Troubleshooting

**"AI not configured"**
→ Check `.env` file exists with correct API key

**"AI analysis failed"**
→ Check internet connection and API key validity

**Rate limit errors**
→ Wait 1 minute (free tier: 60 requests/min)

**Flowchart not rendering**
→ AI might have generated invalid Mermaid syntax, try again

## 💡 Pro Tips

- Start with simple code to test AI
- Try different languages (JS, Python, Java, C++)
- Switch vernacular languages to see AI adaptation
- Use Viva Mode to test your understanding

## 🚀 Next Steps

Once running:
1. Try the sample code
2. Paste your own code
3. Explore AI explanations
4. Practice with Viva Mode

Enjoy the pure AI experience! 🤖
