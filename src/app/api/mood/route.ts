import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Mood from "@/models/Mood";
import { verifyToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const moods = await Mood.find({ userId }).sort({ timestamp: -1 }).limit(30);
    return NextResponse.json({ moods });
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { emoji, color, energy } = await req.json();

    await connectDB();
    const mood = await Mood.create({ userId, emoji, color, energy });
    return NextResponse.json({ mood }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
