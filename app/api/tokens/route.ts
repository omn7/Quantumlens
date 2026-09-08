import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const name = body.name?.trim() || "CLI Access Token";

    // Obtain user context or ensure actual user exists in MongoDB Atlas database
    let userId = body.userId;
    const userEmail = body.userEmail?.trim()?.toLowerCase();
    const userName = body.userName?.trim();

    if (userEmail) {
      const user = await prisma.user.upsert({
        where: { email: userEmail },
        update: {
          name: userName || undefined,
        },
        create: {
          email: userEmail,
          name: userName || userEmail.split("@")[0],
          role: body.userRole?.toUpperCase() || "ANALYST",
          organization: body.organization || "Enterprise Security",
        },
      });
      userId = user.id;
    } else if (!userId || !userId.match(/^[0-9a-fA-F]{24}$/)) {
      const defaultUser = await prisma.user.upsert({
        where: { email: "admin@quantum.lens" },
        update: {},
        create: {
          email: "admin@quantum.lens",
          name: "QuantumLens Admin",
          role: "ADMIN",
        },
      });
      userId = defaultUser.id;
    }

    // Generate crypto-secure token: qlens_pat_ + 32 random hex bytes (64 hex chars)
    const randomHex = crypto.randomBytes(32).toString("hex");
    const fullToken = `qlens_pat_${randomHex}`;
    
    // SHA-256 hash of raw token for zero-knowledge DB persistence
    const tokenHash = crypto.createHash("sha256").update(fullToken).digest("hex");
    const tokenPrefix = `${fullToken.substring(0, 13)}...`;

    const tokenRecord = await prisma.personalAccessToken.create({
      data: {
        name,
        token: fullToken,
        tokenHash,
        tokenPrefix,
        userEmail: userEmail || undefined,
        userName: userName || undefined,
        userId,
      },
    });

    return NextResponse.json(
      {
        success: true,
        id: tokenRecord.id,
        name: tokenRecord.name,
        tokenPrefix: tokenRecord.tokenPrefix,
        token: fullToken,
        createdAt: tokenRecord.createdAt,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create Personal Access Token" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const tokens = await prisma.personalAccessToken.findMany({
      select: {
        id: true,
        name: true,
        tokenPrefix: true,
        createdAt: true,
        lastUsedAt: true,
        userId: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, tokens });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch tokens" },
      { status: 500 }
    );
  }
}
