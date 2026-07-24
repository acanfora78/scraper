// Tipi condivisi tra server e client.

export const CATEGORIE = [
  "B&B",
  "Ristorante",
  "Parrucchiere",
  "Studio Dentistico",
  "Centro Estetico",
  "Fisioterapista",
  "Altro",
] as const;

export type Categoria = (typeof CATEGORIE)[number];

export const STATI = [
  "da contattare",
  "contattato",
  "risposto",
  "interessato",
  "no grazie",
  "cliente attivo",
  "da verificare",
] as const;

export type Stato = (typeof STATI)[number];

export interface Contatto {
  id: number;
  nome_attivita: string;
  categoria: Categoria;
  telefono: string | null;
  indirizzo: string | null;
  rating: number | null;
  numero_recensioni: number | null;
  leva_commerciale: string | null;
  stato: Stato;
  note: string | null;
  data_ultimo_contatto: string | null; // formato YYYY-MM-DD
  messaggio_inviato: string | null;
  created_at: string;
}

// Campi modificabili tramite PATCH sul singolo contatto.
export type ContattoUpdate = Partial<
  Pick<
    Contatto,
    | "nome_attivita"
    | "categoria"
    | "telefono"
    | "indirizzo"
    | "rating"
    | "numero_recensioni"
    | "leva_commerciale"
    | "stato"
    | "note"
    | "data_ultimo_contatto"
    | "messaggio_inviato"
  >
>;

// Riga grezza importata da CSV (intestazioni con accenti come nel seed).
export interface CsvRow {
  "nome_attività"?: string;
  nome_attivita?: string;
  categoria?: string;
  telefono?: string;
  indirizzo?: string;
  rating?: string;
  numero_recensioni?: string;
  leva_commerciale?: string;
  stato?: string;
  note?: string;
  data_ultimo_contatto?: string;
  messaggio_inviato?: string;
}
