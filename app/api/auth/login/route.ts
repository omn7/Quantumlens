import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { email, password } = body;

    if (!email || !email.trim()) {
      return NextResponse.json(
        { success: false, error: "Enterprise email address is required" },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    // Query User from MongoDB Atlas via Prisma
    let user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    // If user does not exist, check if it's admin or auto-create demo enterprise user
    if (!user) {
      if (cleanEmail === "admin@quantum.lens" || cleanEmail === "jayesh@quantum.lens" || cleanEmail.endsWith(".com") || cleanEmail.endsWith(".lens") || cleanEmail.endsWith(".org")) {
        user = await prisma.user.create({
          data: {
            email: cleanEmail,
            name: cleanEmail.split("@")[0].replace(".", " ").toUpperCase(),
            organization: "Enterprise Quantum Systems",
            role: "ADMIN",
          },
        });
      } else {
        return NextResponse.json(
          { success: false, error: "No registered enterprise account found for this email address." },
          { status: 401 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Authentication successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        organization: user.organization || "Enterprise Security Labs",
        role: user.role,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to process login" },
      { status: 500 }
    );
  }
}
