import Papa from "papaparse";
import type Database from "better-sqlite3";
import { CATEGORIE, STATI } from "./types";
import type { Categoria, Contatto, CsvRow, Stato } from "./types";

// Ordine e nomi delle colonne usati sia nell'import che nell'export.
export const CSV_HEADERS = [
  "nome_attività",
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
] as const;

function pulisci(v: string | undefined | null): string | null {
  if (v === undefined || v === null) return null;
  const t = String(v).trim();
  return t === "" ? null : t;
}

function normalizzaCategoria(v: string | undefined): Categoria {
  const t = pulisci(v);
  if (!t) return "Altro";
  const match = CATEGORIE.find(
    (c) => c.toLowerCase() === t.toLowerCase(),
  );
  return (match as Categoria) ?? "Altro";
}

function normalizzaStato(v: string | undefined): Stato {
  const t = pulisci(v);
  if (!t) return "da contattare";
  const match = STATI.find((s) => s.toLowerCase() === t.toLowerCase());
  return (match as Stato) ?? "da contattare";
}

function parseNumero(v: string | undefined): number | null {
  const t = pulisci(v);
  if (!t) return null;
  // Accetta sia "4.5" che "4,5".
  const n = Number(t.replace(",", "."));
  return Number.isFinite(n) ? n : null;
}

function parseIntero(v: string | undefined): number | null {
  const t = pulisci(v);
  if (!t) return null;
  const n = parseInt(t.replace(/[^\d]/g, ""), 10);
  return Number.isFinite(n) ? n : null;
}

export interface ImportResult {
  inseriti: number;
  duplicati: number;
  ignorati: number; // righe senza nome attività
  totaleRighe: number;
}

/**
 * Effettua il parsing di un testo CSV in righe grezze.
 */
export function parseCsv(text: string): CsvRow[] {
  const parsed = Papa.parse<CsvRow>(text, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (h) => h.trim(),
  });
  return parsed.data;
}

/**
 * Importa righe CSV nel database evitando duplicati per nome+telefono.
 * Ritorna il conteggio di inseriti/duplicati/ignorati.
 */
export function importaRighe(db: Database.Database, righe: CsvRow[]): ImportResult {
  const insert = db.prepare(`
    INSERT OR IGNORE INTO contatti (
      nome_attivita, categoria, telefono, indirizzo, rating,
      numero_recensioni, leva_commerciale, stato, note,
      data_ultimo_contatto, messaggio_inviato
    ) VALUES (
      @nome_attivita, @categoria, @telefono, @indirizzo, @rating,
      @numero_recensioni, @leva_commerciale, @stato, @note,
      @data_ultimo_contatto, @messaggio_inviato
    )
  `);

  const result: ImportResult = {
    inseriti: 0,
    duplicati: 0,
    ignorati: 0,
    totaleRighe: righe.length,
  };

  const tx = db.transaction((rows: CsvRow[]) => {
    for (const r of rows) {
      const nome = pulisci(r["nome_attività"] ?? r.nome_attivita);
      if (!nome) {
        result.ignorati++;
        continue;
      }
      const info = insert.run({
        nome_attivita: nome,
        categoria: normalizzaCategoria(r.categoria),
        telefono: pulisci(r.telefono),
        indirizzo: pulisci(r.indirizzo),
        rating: parseNumero(r.rating),
        numero_recensioni: parseIntero(r.numero_recensioni),
        leva_commerciale: pulisci(r.leva_commerciale),
        stato: normalizzaStato(r.stato),
        note: pulisci(r.note),
        data_ultimo_contatto: pulisci(r.data_ultimo_contatto),
        messaggio_inviato: pulisci(r.messaggio_inviato),
      });
      if (info.changes > 0) {
        result.inseriti++;
      } else {
        result.duplicati++;
      }
    }
  });

  tx(righe);
  return result;
}

/**
 * Serializza i contatti in testo CSV per l'export/backup.
 */
export function esportaCsv(contatti: Contatto[]): string {
  const data = contatti.map((c) => ({
    "nome_attività": c.nome_attivita,
    categoria: c.categoria,
    telefono: c.telefono ?? "",
    indirizzo: c.indirizzo ?? "",
    rating: c.rating ?? "",
    numero_recensioni: c.numero_recensioni ?? "",
    leva_commerciale: c.leva_commerciale ?? "",
    stato: c.stato,
    note: c.note ?? "",
    data_ultimo_contatto: c.data_ultimo_contatto ?? "",
    messaggio_inviato: c.messaggio_inviato ?? "",
  }));

  return Papa.unparse(
    { fields: [...CSV_HEADERS], data },
    { quotes: true },
  );
}
