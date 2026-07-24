"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CATEGORIE, STATI } from "@/lib/types";
import type { Contatto, Stato } from "@/lib/types";
import {
  deleteContatto,
  fetchContatti,
  fetchStats,
  updateContatto,
  type Stats,
} from "./api";
import MessaggioModal from "./MessaggioModal";

function statoClass(stato: string): string {
  return "stato-select stato-" + stato.replace(/\s+/g, "-").replace("à", "a");
}

export default function Dashboard() {
  const [contatti, setContatti] = useState<Contatto[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [errore, setErrore] = useState<string | null>(null);

  // Filtri
  const [categoria, setCategoria] = useState("");
  const [stato, setStato] = useState("");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("nome_attivita");
  const [dir, setDir] = useState<"asc" | "desc">("asc");

  const [selezionato, setSelezionato] = useState<Contatto | null>(null);

  const ricarica = useCallback(async () => {
    setLoading(true);
    setErrore(null);
    try {
      const [c, s] = await Promise.all([
        fetchContatti({ categoria, stato, q, sort, dir }),
        fetchStats(),
      ]);
      setContatti(c);
      setStats(s);
    } catch (e) {
      setErrore(e instanceof Error ? e.message : "Errore");
    } finally {
      setLoading(false);
    }
  }, [categoria, stato, q, sort, dir]);

  // Debounce sulla ricerca testuale; gli altri filtri applicano subito.
  useEffect(() => {
    const t = setTimeout(ricarica, q ? 250 : 0);
    return () => clearTimeout(t);
  }, [ricarica, q]);

  function toggleSort(col: string) {
    if (sort === col) {
      setDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSort(col);
      setDir("asc");
    }
  }

  async function cambiaStato(c: Contatto, nuovo: Stato) {
    // Aggiornamento ottimistico.
    setContatti((prev) =>
      prev.map((x) => (x.id === c.id ? { ...x, stato: nuovo } : x)),
    );
    try {
      await updateContatto(c.id, { stato: nuovo });
      const s = await fetchStats();
      setStats(s);
    } catch {
      ricarica();
    }
  }

  async function salvaNote(c: Contatto, note: string) {
    if (note === (c.note ?? "")) return;
    try {
      await updateContatto(c.id, { note });
      setContatti((prev) =>
        prev.map((x) => (x.id === c.id ? { ...x, note } : x)),
      );
    } catch {
      /* ignora */
    }
  }

  async function elimina(c: Contatto) {
    if (!confirm(`Eliminare "${c.nome_attivita}"? L'azione è definitiva.`))
      return;
    await deleteContatto(c.id);
    ricarica();
  }

  const sortArrow = (col: string) =>
    sort === col ? (dir === "asc" ? " ▲" : " ▼") : "";

  const counters = useMemo(() => {
    const p = stats?.perStato ?? {};
    return [
      { lbl: "Totale", num: stats?.totale ?? 0, cls: "" },
      { lbl: "Da contattare", num: p["da contattare"] ?? 0, cls: "" },
      { lbl: "Contattati", num: p["contattato"] ?? 0, cls: "accent" },
      { lbl: "Interessati", num: p["interessato"] ?? 0, cls: "green" },
      { lbl: "Clienti attivi", num: p["cliente attivo"] ?? 0, cls: "green" },
      { lbl: "No grazie", num: p["no grazie"] ?? 0, cls: "red" },
    ];
  }, [stats]);

  return (
    <div>
      <h1>Dashboard contatti</h1>
      <p className="subtitle">
        Filtra, genera il messaggio e apri WhatsApp. L&apos;invio resta sempre
        manuale.
      </p>

      <div className="counters">
        {counters.map((c) => (
          <div key={c.lbl} className={`counter ${c.cls}`}>
            <div className="num">{c.num}</div>
            <div className="lbl">{c.lbl}</div>
          </div>
        ))}
      </div>

      <div className="toolbar">
        <div className="grow">
          <input
            type="search"
            placeholder="🔎 Cerca per nome attività…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Tutte le categorie</option>
          {CATEGORIE.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <select value={stato} onChange={(e) => setStato(e.target.value)}>
          <option value="">Tutti gli stati</option>
          {STATI.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {(categoria || stato || q) && (
          <button
            className="btn sm"
            onClick={() => {
              setCategoria("");
              setStato("");
              setQ("");
            }}
          >
            Azzera filtri
          </button>
        )}
      </div>

      {errore && <div className="callout err">{errore}</div>}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th
                className="sortable"
                onClick={() => toggleSort("nome_attivita")}
              >
                Attività{sortArrow("nome_attivita")}
              </th>
              <th className="sortable" onClick={() => toggleSort("categoria")}>
                Categoria{sortArrow("categoria")}
              </th>
              <th>Telefono</th>
              <th className="sortable" onClick={() => toggleSort("rating")}>
                Rating{sortArrow("rating")}
              </th>
              <th>Leva commerciale</th>
              <th className="sortable" onClick={() => toggleSort("stato")}>
                Stato{sortArrow("stato")}
              </th>
              <th
                className="sortable"
                onClick={() => toggleSort("data_ultimo_contatto")}
              >
                Ultimo contatto{sortArrow("data_ultimo_contatto")}
              </th>
              <th>Note</th>
              <th>Azioni</th>
            </tr>
          </thead>
          <tbody>
            {loading && contatti.length === 0 ? (
              <tr>
                <td colSpan={9} className="empty">
                  Caricamento…
                </td>
              </tr>
            ) : contatti.length === 0 ? (
              <tr>
                <td colSpan={9} className="empty">
                  Nessun contatto trovato. Prova ad{" "}
                  <a href="/import" style={{ color: "var(--accent)" }}>
                    importare un CSV
                  </a>
                  .
                </td>
              </tr>
            ) : (
              contatti.map((c) => (
                <tr key={c.id}>
                  <td className="cell-nome">
                    {c.nome_attivita}
                    {c.indirizzo && (
                      <div className="muted" style={{ fontWeight: 400, fontSize: 12 }}>
                        {c.indirizzo}
                      </div>
                    )}
                  </td>
                  <td>
                    <span className="badge">{c.categoria}</span>
                  </td>
                  <td className="muted" style={{ whiteSpace: "nowrap" }}>
                    {c.telefono || "—"}
                  </td>
                  <td>
                    {c.rating != null ? (
                      <span className="rating">
                        ★ {c.rating}
                        {c.numero_recensioni != null && (
                          <span className="muted" style={{ fontWeight: 400 }}>
                            {" "}
                            ({c.numero_recensioni})
                          </span>
                        )}
                      </span>
                    ) : (
                      <span className="muted">—</span>
                    )}
                  </td>
                  <td className="cell-leva">{c.leva_commerciale || "—"}</td>
                  <td>
                    <select
                      className={statoClass(c.stato)}
                      value={c.stato}
                      onChange={(e) => cambiaStato(c, e.target.value as Stato)}
                    >
                      {STATI.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="muted" style={{ whiteSpace: "nowrap" }}>
                    {c.data_ultimo_contatto || "—"}
                  </td>
                  <td>
                    <input
                      type="text"
                      defaultValue={c.note ?? ""}
                      placeholder="Note…"
                      style={{ minWidth: 140, fontSize: 12.5 }}
                      onBlur={(e) => salvaNote(c, e.target.value)}
                    />
                  </td>
                  <td>
                    <div className="cell-actions">
                      <button
                        className="btn green sm"
                        onClick={() => setSelezionato(c)}
                        title="Genera messaggio e apri WhatsApp"
                      >
                        💬 Messaggio
                      </button>
                      <button
                        className="btn ghost sm"
                        onClick={() => elimina(c)}
                        title="Elimina contatto"
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="hint" style={{ marginTop: 12 }}>
        {contatti.length} contatti mostrati · le note si salvano quando esci dal
        campo · clicca sulle intestazioni per ordinare.
      </p>

      {selezionato && (
        <MessaggioModal
          contatto={selezionato}
          onClose={() => setSelezionato(null)}
          onInviato={async (patch) => {
            const agg = await updateContatto(selezionato.id, patch);
            setContatti((prev) =>
              prev.map((x) => (x.id === agg.id ? agg : x)),
            );
            const s = await fetchStats();
            setStats(s);
          }}
          onSalvaBozza={async (messaggio_inviato) => {
            await updateContatto(selezionato.id, { messaggio_inviato });
          }}
        />
      )}
    </div>
  );
}
