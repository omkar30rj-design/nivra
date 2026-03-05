import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

interface TokenPayload {
  userId: string;
  email: string;
}

/** Extract and verify JWT from Authorization header */
export function verifyToken(req: NextRequest): string | null {
  try {
    const header = req.headers.get("authorization") ?? "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return null;

    const payload = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;
    return payload.userId;
  } catch {
    return null;
  }
}
