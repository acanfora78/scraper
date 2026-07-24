import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { STATI } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// GET /api/stats — contatori totali e per stato
export async function GET() {
  const totale = (
    db.prepare("SELECT COUNT(*) AS n FROM contatti").get() as { n: number }
  ).n;

  const rows = db
    .prepare("SELECT stato, COUNT(*) AS n FROM contatti GROUP BY stato")
    .all() as { stato: string; n: number }[];

  const perStato: Record<string, number> = {};
  for (const s of STATI) perStato[s] = 0;
  for (const r of rows) perStato[r.stato] = r.n;

  return NextResponse.json({ totale, perStato });
}
