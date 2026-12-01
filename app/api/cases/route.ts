import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { listAccessibleCases } from "@/lib/cases-db";
import type { Role } from "@/lib/types";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id || !session.user.role) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const cases = await listAccessibleCases({
      id: session.user.id,
      role: session.user.role as Role,
    });

    return NextResponse.json(
      cases.map((item) => ({
        id: item.id,
        patientCode: item.patientCode,
        resultIssuedAt: item.resultIssuedAt.toISOString(),
        status: item.status,
        ownerName: item.owner?.name ?? null,
        ownerRole: item.owner?.role ?? null,
        updatedAt: item.updatedAt.toISOString(),
        timelineCount: item._count.timeline,
        referralCount: item._count.referrals,
      }))
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to load cases" },
      { status: 500 }
    );
  }
}
