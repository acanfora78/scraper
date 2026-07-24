import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { CATEGORIE, STATI } from "@/lib/types";
import type { Contatto } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// GET /api/contatti?categoria=...&stato=...&q=...&sort=...&dir=asc|desc
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const categoria = sp.get("categoria");
  const stato = sp.get("stato");
  const q = sp.get("q");
  const sort = sp.get("sort") || "nome_attivita";
  const dir = sp.get("dir") === "desc" ? "DESC" : "ASC";

  const colonneOrdinabili = new Set([
    "nome_attivita",
    "categoria",
    "stato",
    "rating",
    "numero_recensioni",
    "data_ultimo_contatto",
  ]);
  const orderCol = colonneOrdinabili.has(sort) ? sort : "nome_attivita";

  const where: string[] = [];
  const params: Record<string, unknown> = {};

  if (categoria && CATEGORIE.includes(categoria as never)) {
    where.push("categoria = @categoria");
    params.categoria = categoria;
  }
  if (stato && STATI.includes(stato as never)) {
    where.push("stato = @stato");
    params.stato = stato;
  }
  if (q && q.trim()) {
    where.push("lower(nome_attivita) LIKE @q");
    params.q = `%${q.trim().toLowerCase()}%`;
  }

  const whereSql = where.length ? `WHERE ${where.join(" AND ")}` : "";
  const rows = db
    .prepare(
      `SELECT * FROM contatti ${whereSql}
       ORDER BY ${orderCol} ${dir}, nome_attivita ASC`,
    )
    .all(params) as Contatto[];

  return NextResponse.json(rows);
}

// POST /api/contatti  — crea un nuovo contatto a mano
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body || !body.nome_attivita || !String(body.nome_attivita).trim()) {
    return NextResponse.json(
      { error: "Il nome attività è obbligatorio." },
      { status: 400 },
    );
  }

  const categoria = CATEGORIE.includes(body.categoria) ? body.categoria : "Altro";
  const stato = STATI.includes(body.stato) ? body.stato : "da contattare";

  try {
    const info = db
      .prepare(
        `INSERT INTO contatti
           (nome_attivita, categoria, telefono, indirizzo, rating,
            numero_recensioni, leva_commerciale, stato, note)
         VALUES
           (@nome_attivita, @categoria, @telefono, @indirizzo, @rating,
            @numero_recensioni, @leva_commerciale, @stato, @note)`,
      )
      .run({
        nome_attivita: String(body.nome_attivita).trim(),
        categoria,
        telefono: body.telefono ?? null,
        indirizzo: body.indirizzo ?? null,
        rating: body.rating ?? null,
        numero_recensioni: body.numero_recensioni ?? null,
        leva_commerciale: body.leva_commerciale ?? null,
        stato,
        note: body.note ?? null,
      });

    const nuovo = db
      .prepare("SELECT * FROM contatti WHERE id = ?")
      .get(info.lastInsertRowid) as Contatto;
    return NextResponse.json(nuovo, { status: 201 });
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
