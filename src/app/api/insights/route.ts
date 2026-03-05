import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { burnoutScore, moodTrend, screenTime } = await req.json();

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      // Return a helpful fallback when no API key is set
      return NextResponse.json({
        insight: generateFallbackInsight(burnoutScore),
      });
    }

    const prompt = `You are Nivra, a compassionate AI mental health assistant for students.
A student has the following data:
- Burnout risk score: ${burnoutScore}%
- Mood trend this week: ${moodTrend}
- Daily screen time: ${screenTime} minutes

Provide a short, empathetic, actionable insight (3-4 sentences max). Be warm and encouraging. 
End with one specific micro-action they can take right now.`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 200,
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const insight = data.choices?.[0]?.message?.content ?? generateFallbackInsight(burnoutScore);

    return NextResponse.json({ insight });
  } catch (err) {
    console.error("[insights]", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

function generateFallbackInsight(score: number): string {
  if (score > 70) {
    return "Your behavioral patterns suggest you're approaching burnout territory. Late-night screen use is a key driver — try a digital sunset at 10 PM. Right now: close all tabs except what you're working on and take three slow breaths.";
  }
  if (score > 45) {
    return "You're showing moderate stress signals this week. Your mood tends to recover on weekends, which tells us rest genuinely helps you. Right now: drink a glass of water and step outside for 2 minutes.";
  }
  return "You're doing well this week! Your stress levels are low and mood is trending positive. Keep your current sleep schedule — it's clearly working. Right now: acknowledge one thing you're proud of today.";
}
