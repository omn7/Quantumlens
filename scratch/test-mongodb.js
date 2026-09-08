import { PrismaClient } from "@prisma/client";
import crypto from "crypto";

const prisma = new PrismaClient();

async function main() {
  console.log("Connecting to MongoDB Atlas...");

  // 1. Create or fetch User
  const user = await prisma.user.upsert({
    where: { email: "jayesh@quantum.lens" },
    update: {},
    create: {
      email: "jayesh@quantum.lens",
      name: "Jayesh Mahajan",
      role: "ADMIN",
    },
  });
  console.log("✓ User created/fetched on MongoDB Atlas:", user);

  // 2. Create Personal Access Token
  const rawToken = `qlens_pat_${crypto.randomBytes(32).toString("hex")}`;
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  const tokenPrefix = `${rawToken.substring(0, 13)}...`;

  const pat = await prisma.personalAccessToken.create({
    data: {
      name: "MongoDB Atlas Test CLI Token",
      tokenHash,
      tokenPrefix,
      userId: user.id,
    },
  });
  console.log("✓ PAT Token created on MongoDB Atlas:", pat);
  console.log("Raw Token:", rawToken);

  // 3. Verify PAT Token lookup by hash
  const verifiedPat = await prisma.personalAccessToken.findUnique({
    where: { tokenHash },
    include: { user: true },
  });
  console.log("✓ PAT Token hash lookup verified:", verifiedPat?.name, "User:", verifiedPat?.user?.email);

  // 4. Create ScanReport
  const scanReport = await prisma.scanReport.create({
    data: {
      userId: user.id,
      projectName: "cyberpunk-pqc-scanner",
      targetPath: ".",
      totalAssets: 28,
      hndlCritical: 15,
      shelfLifeX: 10.0,
      migrationTimeY: 5.0,
      crqcTimelineZ: 8.0,
      moscaBreach: true,
      cryptoAgility: 16.8,
      blastRadius: JSON.stringify([{ areaId: 1, title: "DB Storage Overflow" }]),
      cbomPayload: JSON.stringify({ bomFormat: "CycloneDX", specVersion: "1.6" }),
    },
  });
  console.log("✓ ScanReport created on MongoDB Atlas:", scanReport.id, scanReport.projectName);

  console.log("\n🎉 ALL MONGODB ATLAS PRISMA OPERATIONS SUCCESSFUL!");
}

main()
  .catch((e) => {
    console.error("❌ MongoDB Atlas Test Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
