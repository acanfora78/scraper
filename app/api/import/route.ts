import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { importaRighe, parseCsv } from "@/lib/csv";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

// POST /api/import — importa un CSV (multipart file oppure testo grezzo)
export async function POST(req: NextRequest) {
  try {
    let text = "";
    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      const file = form.get("file");
      if (!file || typeof file === "string") {
        return NextResponse.json(
          { error: "Nessun file CSV caricato." },
          { status: 400 },
        );
      }
      text = await file.text();
    } else {
      text = await req.text();
    }

    if (!text.trim()) {
      return NextResponse.json({ error: "CSV vuoto." }, { status: 400 });
    }

    const righe = parseCsv(text);
    const res = importaRighe(db, righe);
    return NextResponse.json(res);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
