import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const scanId = params.id;
    if (!scanId) {
      return NextResponse.json(
        { success: false, error: "Scan ID parameter is required" },
        { status: 400 }
      );
    }

    const scanRecord = await prisma.scanReport.findUnique({
      where: { id: scanId },
      include: { user: true },
    });

    if (!scanRecord) {
      return NextResponse.json(
        { success: false, error: "Scan report custom link not found." },
        { status: 404 }
      );
    }

    if (!scanRecord.userId || !scanRecord.user) {
      return NextResponse.json(
        { success: false, error: "401 Unauthorized: Registered report user owner not present in database." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      scanReport: scanRecord,
      userVerified: true,
      owner: {
        id: scanRecord.user.id,
        email: scanRecord.user.email,
        name: scanRecord.user.name,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch scan report" },
      { status: 500 }
    );
  }
}
