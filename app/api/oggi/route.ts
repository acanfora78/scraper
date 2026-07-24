import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { Contatto } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Data odierna in formato YYYY-MM-DD (fuso locale del server = il tuo computer).
function oggiISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const g = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${g}`;
}

// GET /api/oggi — statistiche della giornata per il tracker
export async function GET() {
  const oggi = oggiISO();

  // Contatti il cui ultimo contatto è avvenuto oggi.
  const contattatiOggi = db
    .prepare(
      "SELECT * FROM contatti WHERE data_ultimo_contatto = ? ORDER BY nome_attivita",
    )
    .all(oggi) as Contatto[];

  const contattati = contattatiOggi.length;
  const risposte = contattatiOggi.filter((c) =>
    ["risposto", "interessato", "cliente attivo"].includes(c.stato),
  ).length;
  const interessati = contattatiOggi.filter((c) =>
    ["interessato", "cliente attivo"].includes(c.stato),
  ).length;

  const conversione = contattati > 0 ? (interessati / contattati) * 100 : 0;

  return NextResponse.json({
    data: oggi,
    contattati,
    risposte,
    interessati,
    conversione: Math.round(conversione * 10) / 10,
    contatti: contattatiOggi,
  });
}
