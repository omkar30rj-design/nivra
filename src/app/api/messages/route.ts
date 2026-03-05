import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import FutureMessage from "@/models/FutureMessage";
import { verifyToken } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await connectDB();
    const messages = await FutureMessage.find({ userId }).sort({ createdAt: -1 });
    return NextResponse.json({ messages });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { content, mood } = await req.json();
    if (!content?.trim()) {
      return NextResponse.json({ error: "Message content required" }, { status: 400 });
    }

    await connectDB();
    const message = await FutureMessage.create({ userId, content, mood });
    return NextResponse.json({ message }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const userId = verifyToken(req);
    if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await req.json();
    await connectDB();
    await FutureMessage.findOneAndDelete({ _id: id, userId });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
