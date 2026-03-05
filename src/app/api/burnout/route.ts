import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import BurnoutLog from "@/models/BurnoutLog";
import { verifyToken } from "@/lib/auth";
import { BURNOUT_FACTORS } from "@/lib/constants";

export async function GET(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const latest = await BurnoutLog.findOne({ userId }).sort({ date: -1 });

    // Return latest log or default mock data
    return NextResponse.json({
      riskScore: latest?.riskScore ?? 67,
      factors: latest?.factors ?? BURNOUT_FACTORS,
    });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { riskScore, factors } = await req.json();
    await connectDB();
    const log = await BurnoutLog.create({ userId, riskScore, factors });
    return NextResponse.json({ log }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
