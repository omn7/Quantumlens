import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { name, email, organization, password, role = "SECURITY_LEAD" } = body;

    if (!email || !email.trim()) {
      return NextResponse.json(
        { success: false, error: "Enterprise email address is required." },
        { status: 400 }
      );
    }

    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: "Full name is required." },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    // Check if user already exists in MongoDB Atlas
    const existing = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: "An account with this email address already exists. Please sign in instead." },
        { status: 409 }
      );
    }

    const passwordHash = password ? crypto.createHash("sha256").update(password).digest("hex") : null;

    // Create User record in MongoDB Atlas via Prisma
    const user = await prisma.user.create({
      data: {
        email: cleanEmail,
        name: name.trim(),
        organization: organization?.trim() || "Enterprise Security Labs",
        passwordHash,
        role: role.toUpperCase(),
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Enterprise account successfully created.",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          organization: user.organization,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create enterprise account" },
      { status: 500 }
    );
  }
}
