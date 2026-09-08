import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const tokenId = params.id;
    if (!tokenId) {
      return NextResponse.json(
        { success: false, error: "Token ID parameter is required" },
        { status: 400 }
      );
    }

    await prisma.personalAccessToken.delete({
      where: { id: tokenId },
    });

    return NextResponse.json({
      success: true,
      message: `Personal Access Token ${tokenId} successfully revoked.`,
    });
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json(
        { success: false, error: "Token not found or already revoked." },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { success: false, error: error.message || "Failed to revoke token" },
      { status: 500 }
    );
  }
}
