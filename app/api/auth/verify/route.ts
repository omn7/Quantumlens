import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { authenticated: false, error: "Missing or malformed Authorization header. Expected Bearer <token>" },
        { status: 401 }
      );
    }

    const rawToken = authHeader.replace("Bearer ", "").trim();
    if (!rawToken) {
      return NextResponse.json(
        { authenticated: false, error: "Bearer token string cannot be empty" },
        { status: 401 }
      );
    }

    // Compute SHA-256 hash of incoming raw token
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");

    // Search PersonalAccessToken table
    const tokenRecord = await prisma.personalAccessToken.findUnique({
      where: { tokenHash },
      include: { user: true },
    });

    if (!tokenRecord) {
      return NextResponse.json(
        { authenticated: false, error: "Invalid or revoked Personal Access Token." },
        { status: 401 }
      );
    }

    // Update lastUsedAt timestamp asynchronously
    await prisma.personalAccessToken.update({
      where: { id: tokenRecord.id },
      data: { lastUsedAt: new Date() },
    }).catch(() => {});

    return NextResponse.json({
      authenticated: true,
      tokenPrefix: tokenRecord.tokenPrefix,
      user: {
        id: tokenRecord.user.id,
        email: tokenRecord.userEmail || tokenRecord.user.email,
        name: tokenRecord.userName || tokenRecord.user.name,
        role: tokenRecord.user.role,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { authenticated: false, error: error.message || "Authentication verification failed" },
      { status: 500 }
    );
  }
}
