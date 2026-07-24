// Helper client per parlare con le API locali.
import type { Contatto, ContattoUpdate } from "@/lib/types";

export interface Stats {
  totale: number;
  perStato: Record<string, number>;
}

export interface OggiStats {
  data: string;
  contattati: number;
  risposte: number;
  interessati: number;
  conversione: number;
  contatti: Contatto[];
}

export async function fetchContatti(query: {
  categoria?: string;
  stato?: string;
  q?: string;
  sort?: string;
  dir?: string;
}): Promise<Contatto[]> {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v) sp.set(k, v);
  }
  const res = await fetch(`/api/contatti?${sp.toString()}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Errore nel caricamento contatti");
  return res.json();
}

export async function fetchStats(): Promise<Stats> {
  const res = await fetch("/api/stats", { cache: "no-store" });
  if (!res.ok) throw new Error("Errore nel caricamento statistiche");
  return res.json();
}

export async function fetchOggi(): Promise<OggiStats> {
  const res = await fetch("/api/oggi", { cache: "no-store" });
  if (!res.ok) throw new Error("Errore nel caricamento tracker");
  return res.json();
}

export async function updateContatto(
  id: number,
  patch: ContattoUpdate,
): Promise<Contatto> {
  const res = await fetch(`/api/contatti/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || "Errore nell'aggiornamento");
  }
  return res.json();
}

export async function deleteContatto(id: number): Promise<void> {
  const res = await fetch(`/api/contatti/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Errore nell'eliminazione");
}

// Data odierna in formato YYYY-MM-DD (fuso locale del browser).
export function oggiISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const g = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${g}`;
}
