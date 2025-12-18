# 📚 Economics Study Tool - NotebookLM Inspired MVP

An interactive study tool built with Next.js and Google's Gemini AI, inspired by NotebookLM. This application helps students learn economics through AI-powered conversations, PDF analysis, and YouTube video summaries.

## 🚀 Live Demo

**Demo Link:** https://notebooklm-mvp.vercel.app

## 🎯 Features

### ✅ Core Features (As Required)

1. **📖 PDF Processing**
   - Upload economics textbook chapters
   - Automatic text extraction and analysis
   - AI uses PDF content to answer questions

2. **🎥 YouTube Video Integration**
   - Fetches transcripts from YouTube videos
   - Processes video content for context
   - Pre-configured with assignment videos

3. **💬 Interactive AI Chat (Audio Dialogue Mode)**
   - Two-person dialogue simulation (student-teacher)
   - Ask questions and get clarifications
   - Context-aware responses based on uploaded materials
   - **Text-to-Speech audio responses** (toggle on/off)

4. **📊 Video Summaries**
   - AI-generated comprehensive summaries
   - Key concepts and definitions
   - Exam tips and practice questions
   - Visualized study guides

## 🚀 Live Demo

**Demo Link:** [Your Deployed URL Here]

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **AI:** Google Gemini 2.5 Flash
- **Language:** TypeScript
- **Styling:** CSS Modules
- **PDF Processing:** pdf-parse
- **YouTube:** youtube-transcript
- **Audio:** Web Speech API (Text-to-Speech)

## 📦 Installation & Setup

### Prerequisites

- Node.js 20.x or higher
- npm or yarn
- Google Gemini API Key

### Step 1: Clone the Repository

\`\`\`bash
git clone <your-repo-url>
cd notebooklm-mvp
\`\`\`

### Step 2: Install Dependencies

\`\`\`bash
npm install
\`\`\`

### Step 3: Set Up Environment Variables

Create a \`.env.local\` file in the root directory:

\`\`\`env
GEMINI_API_KEY=your_gemini_api_key_here
\`\`\`

**How to get a Gemini API Key:**
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in \`.env.local\`

### Step 4: Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Step 5: Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## 📖 How to Use

### 1. Upload Study Materials

- **PDF Upload:** Click "📄 Upload PDF" to upload the economics chapter
- **YouTube Videos:** Click "🎥 Load YouTube Videos" to process the assignment videos

### 2. Interactive Chat

- Switch to the "💬 Interactive Chat" tab
- Ask questions about economics concepts
- The AI will answer based on your uploaded materials
- Toggle "🔊 Audio ON" to hear responses spoken aloud

### 3. Video Summaries

- Switch to the "📊 Video Summary" tab
- View AI-generated summaries with:
  - Key concepts
  - Important definitions
  - Exam tips
  - Practice questions

## 🎓 Assignment Sources

This tool is pre-configured with the following study materials:

**PDF:** Economics Chapter (Upload manually)
- [Google Drive Link](https://drive.google.com/file/d/1K9tjpEljoDnYXwW1y4jt_gxW1753lxBW/view?usp=drive_link)

**YouTube Videos:**
- [Video 1](https://youtu.be/Ec19ljjvlCI?list=TLGG6f3IQWMbfUswNDExMjAyNQ)
- [Video 2](https://www.youtube.com/watch?v=Z_S0VA4jKes&t=3s)

## 🏗️ Project Structure

\`\`\`
notebooklm-mvp/
├── app/
│   ├── api/
│   │   ├── chat/route.ts              # AI chat endpoint
│   │   ├── upload-pdf/route.ts        # PDF processing
│   │   ├── youtube-transcript/route.ts # YouTube integration
│   │   └── generate-summary/route.ts  # Video summaries
│   ├── study/
│   │   ├── page.tsx                   # Main study tool UI
│   │   └── study.module.css           # Styling
│   ├── layout.tsx
│   └── page.tsx                       # Home (redirects to /study)
├── lib/
│   └── gemini.ts                      # Gemini AI configuration
├── .env.local                         # Environment variables
├── package.json
└── README.md
\`\`\`

## 🔧 API Endpoints

### POST /api/chat
Chat with AI using uploaded context
\`\`\`json
{
  "question": "What is supply and demand?",
  "context": "PDF and video content..."
}
\`\`\`

### POST /api/upload-pdf
Upload and process PDF files
\`\`\`
FormData with 'pdf' file
\`\`\`

### POST /api/youtube-transcript
Fetch YouTube video transcripts
\`\`\`json
{
  "videoUrl": "https://youtube.com/watch?v=..."
}
\`\`\`

### POST /api/generate-summary
Generate AI-powered video summaries
\`\`\`json
{
  "videoTranscript": "...",
  "videoTitle": "Economics Video"
}
\`\`\`

## 🎨 Features Showcase

### Audio Dialogue Mode
- Toggle audio on/off with the 🔊 button
- AI responses are spoken using text-to-speech
- Simulates a teacher-student conversation

### Context-Aware Learning
- AI answers are based on your uploaded materials
- Combines PDF content and video transcripts
- Provides relevant, personalized explanations

### Modern UI
- Clean, professional design inspired by NotebookLM
- Responsive layout for mobile and desktop
- Smooth animations and transitions

## 🐛 Troubleshooting

### API Key Issues
- Ensure your \`.env.local\` file has the correct format: \`GEMINI_API_KEY=AIza...\`
- No quotes or spaces around the key
- Restart the dev server after changing \`.env.local\`

### PDF Upload Fails
- Check file size (keep under 10MB)
- Ensure the file is a valid PDF
- Check browser console for errors

### YouTube Transcript Errors
- Some videos may not have transcripts available
- Ensure the video URL is correct
- Try the pre-configured assignment videos first

## 📝 Assignment Checklist

- ✅ Audio Two-Person Dialogue Mode (Text-to-Speech)
- ✅ Interactive Q&A with AI
- ✅ Video Summaries with exam tips
- ✅ PDF Processing
- ✅ YouTube Video Integration
- ✅ Working demo
- ✅ GitHub repository
- ✅ README with setup instructions

## 👨‍💻 Developer

**Name:** [Your Name]
**Email:** [Your Email]
**Application:** AI and Full Stack Intern

## 📄 License

This project was created as part of an internship application for Markaroo.

## 🙏 Acknowledgments

- Built with Next.js and Google Gemini AI
- Inspired by Google's NotebookLM
- Created for Markaroo internship application
