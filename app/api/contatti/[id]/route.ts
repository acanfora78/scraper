import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { CATEGORIE, STATI } from "@/lib/types";
import type { Contatto } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// Colonne modificabili via PATCH.
const CAMPI_AGGIORNABILI = new Set([
  "nome_attivita",
  "categoria",
  "telefono",
  "indirizzo",
  "rating",
  "numero_recensioni",
  "leva_commerciale",
  "stato",
  "note",
  "data_ultimo_contatto",
  "messaggio_inviato",
]);

// PATCH /api/contatti/:id  — aggiorna uno o più campi
export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "ID non valido." }, { status: 400 });
  }

  const esistente = db
    .prepare("SELECT * FROM contatti WHERE id = ?")
    .get(id) as Contatto | undefined;
  if (!esistente) {
    return NextResponse.json({ error: "Contatto non trovato." }, { status: 404 });
  }

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Corpo non valido." }, { status: 400 });
  }

  const set: string[] = [];
  const values: Record<string, unknown> = { id };

  for (const [key, value] of Object.entries(body)) {
    if (!CAMPI_AGGIORNABILI.has(key)) continue;
    if (key === "categoria" && !CATEGORIE.includes(value as never)) continue;
    if (key === "stato" && !STATI.includes(value as never)) continue;
    set.push(`${key} = @${key}`);
    values[key] = value === "" ? null : value;
  }

  if (set.length === 0) {
    return NextResponse.json(
      { error: "Nessun campo valido da aggiornare." },
      { status: 400 },
    );
  }

  try {
    db.prepare(`UPDATE contatti SET ${set.join(", ")} WHERE id = @id`).run(values);
    const aggiornato = db
      .prepare("SELECT * FROM contatti WHERE id = ?")
      .get(id) as Contatto;
    return NextResponse.json(aggiornato);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    if (msg.includes("UNIQUE")) {
      return NextResponse.json(
        { error: "Esiste già un contatto con questo nome e telefono." },
        { status: 409 },
      );
    }
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

// DELETE /api/contatti/:id
export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  const id = Number(params.id);
  if (!Number.isInteger(id)) {
    return NextResponse.json({ error: "ID non valido." }, { status: 400 });
  }
  const info = db.prepare("DELETE FROM contatti WHERE id = ?").run(id);
  if (info.changes === 0) {
    return NextResponse.json({ error: "Contatto non trovato." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
