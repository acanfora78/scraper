import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { esportaCsv } from "@/lib/csv";
import type { Contatto } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// GET /api/export — scarica l'intero database in CSV per backup/analisi
export async function GET() {
  const contatti = db
    .prepare("SELECT * FROM contatti ORDER BY categoria, nome_attivita")
    .all() as Contatto[];

  const csv = esportaCsv(contatti);
  const data = new Date().toISOString().slice(0, 10);

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="contatti_export_${data}.csv"`,
    },
  });
}
