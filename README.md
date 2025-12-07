# ✨ Worklense - Smart Work Reports for Gen Z Professionals

> **Transform your casual work notes into professional reports in seconds.**

Tired of staring at a blank document trying to write your daily work report? Worklense is here to save you. Just drop your unfiltered work thoughts, and we'll transform them into a polished, professional report that'll make your manager think you're absolutely crushing it. 

Because let's be real—you probably are. 🚀

## 🎯 What Worklense Does

- **Turns Chaos into Order**: Input your raw, casual work notes
- **Generates Professional Reports**: AI-powered formatting and structure
- **Saves You Time**: What took 30 minutes now takes 30 seconds
- **Gen Z Friendly**: Built by and for young professionals navigating the corporate world
- **One-Click Export**: Copy or download your report instantly

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS 4
- **AI**: Groq API (Llama 3.3 70B)
- **Runtime**: Node.js 18+

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Groq API Key (get one free at [groq.com](https://groq.com))

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd worklense
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 💡 How to Use

1. **Drop Your Work Notes**: Write whatever you did today—casual, unfiltered, no structure needed
   - "worked on dashboard bug, fixed login thing, attended like 3 meetings, grabbed coffee"
   - Just paste it in, we'll handle the rest

2. **Generate Report**: Click "✨ Generate My Report" and watch the magic happen

3. **Copy or Download**: 
   - **Copy & Paste**: Straight to Slack, Email, or wherever
   - **Download**: Get a `.txt` file for your records

## 🎨 Features

✅ Clean, modern UI optimized for productivity  
✅ Dark mode support  
✅ Real-time character count  
✅ Error handling and user feedback  
✅ Professional formatting with time estimates  
✅ Emoji-enhanced readability  
✅ Fully responsive (mobile, tablet, desktop)  
✅ Fast AI processing with Groq  

## 📋 Report Structure

Worklense generates reports with:

```
Executive Summary (1-2 lines highlighting your value)

📌 Task Title 1 (Time spent)
   - Clear, action-oriented description
   - Professional language
   
📌 Task Title 2 (Time spent)
   - Key achievements highlighted
   - Measurable outcomes

🎯 Key Achievements
   - Your biggest wins of the day
```

## 🔧 Development

### Project Structure
```
worklense/
├── app/
│   ├── api/
│   │   └── generateReport/
│   │       └── route.ts          # AI report generation endpoint
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Main UI component
│   └── globals.css                # Tailwind & custom styles
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
└── README.md
```

### Build & Deploy

**Build for production:**
```bash
npm run build
```

**Start production server:**
```bash
npm start
```

## 🌟 For Gen Z Professionals

We get it. Corporate isn't always easy, and documentation feels like busywork. Worklense respects your time by:

- Removing the friction from status updates
- Making you sound professional without sounding fake
- Getting you back to actual work faster
- Supporting dark mode because your eyes matter
- Using language that feels natural, not robotic

## 🛡️ Privacy & Security

- Your reports are processed in real-time by Groq's API
- No data is stored on our servers
- Use your own API key for complete control
- All processing happens server-side for security

## 🚨 Troubleshooting

**"Failed to generate report"**
- Check your Groq API key is valid
- Ensure it's in `.env.local`
- Make sure you have API credits available

**Slow generation**
- First request might take a few seconds (normal)
- Groq usually responds within 2-5 seconds
- Check your internet connection

**Copy not working**
- Make sure you're using HTTPS or localhost
- Browser permissions for clipboard access

## 🤝 Contributing

Have ideas to make Worklense better for Gen Z professionals? We'd love to hear it!

## 📝 License

Built with ❤️ for Gen Z professionals everywhere.

---

**Made by Yasin Memon** • Built for the modern workforce

*Stop writing reports. Start doing real work.* ✨
