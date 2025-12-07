import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

async function toolCalling(text: string) {
  const completions = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: 'system', 
        content: `You are Worklense, a professional yet Gen Z-friendly work report generator. The user will describe their work in casual/raw text.
        Transform it into a polished, professional report that will impress their manager. Use this structure:
        - Professional English (no casual slang)
        - Time distribution (realistic hour/minute breakdown)
        - Bullet points with clear task titles
        - Brief, impactful descriptions (action-oriented)
        - Add relevant emojis for visual appeal (use sparingly, 1-2 per section)
        - Start with a brief executive summary (1-2 lines)
        - End with key achievements highlighted
        Make it look like they crushed it at work - because if they did this much, they deserve credit!`
      },
      { role: "user", content: text}
    ]
  });

  return completions.choices[0].message.content;
}

export async function POST(request: NextRequest) {
  try {
    const {text} = await request.json();
    const result = await toolCalling(text);
    return NextResponse.json({ success: true, result, status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: (error as Error).message, status: 500 });
  }
}