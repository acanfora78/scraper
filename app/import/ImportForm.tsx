"use client";

import { useRef, useState } from "react";

interface ImportResult {
  inseriti: number;
  duplicati: number;
  ignorati: number;
  totaleRighe: number;
}

export default function ImportForm() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [errore, setErrore] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function invia() {
    if (!file) return;
    setLoading(true);
    setErrore(null);
    setResult(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/import", { method: "POST", body: form });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Errore durante l'import");
      setResult(body);
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
    } catch (e) {
      setErrore(e instanceof Error ? e.message : "Errore");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>Import CSV</h1>
      <p className="subtitle">
        Carica un CSV con la stessa struttura del seed. I duplicati (stesso nome
        attività + telefono) vengono ignorati automaticamente.
      </p>

      <div className="card">
        <label htmlFor="file" style={{ fontWeight: 600, display: "block", marginBottom: 8 }}>
          File CSV
        </label>
        <input
          id="file"
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        <div className="row-inline" style={{ marginTop: 14 }}>
          <button
            className="btn primary"
            onClick={invia}
            disabled={!file || loading}
          >
            {loading ? "Import in corso…" : "📥 Importa"}
          </button>
          {file && <span className="muted">{file.name}</span>}
        </div>
      </div>

      {errore && <div className="callout err">{errore}</div>}

      {result && (
        <div className="callout ok">
          ✅ Import completato — righe lette: <strong>{result.totaleRighe}</strong>,
          inseriti: <strong>{result.inseriti}</strong>, duplicati ignorati:{" "}
          <strong>{result.duplicati}</strong>
          {result.ignorati > 0 && (
            <>
              , righe senza nome ignorate: <strong>{result.ignorati}</strong>
            </>
          )}
          .{" "}
          <a href="/" style={{ color: "var(--green-dark)" }}>
            Vai alla Dashboard →
          </a>
        </div>
      )}

      <div className="card">
        <h3 style={{ marginTop: 0 }}>Struttura colonne attesa</h3>
        <p className="muted" style={{ marginTop: 0 }}>
          La prima riga del CSV deve contenere queste intestazioni (l&apos;ordine
          non conta, le colonne mancanti restano vuote):
        </p>
        <pre
          style={{
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "10px 12px",
            overflowX: "auto",
            fontSize: 12.5,
            margin: 0,
          }}
        >
{`nome_attività, categoria, telefono, indirizzo, rating,
numero_recensioni, leva_commerciale, stato, note,
data_ultimo_contatto, messaggio_inviato`}
        </pre>
        <p className="hint">
          Puoi anche reimportare lo stesso file più volte senza creare doppioni.
          In alternativa, da terminale:{" "}
          <code>npm run import:csv -- percorso/al/file.csv</code>
        </p>
      </div>
    </div>
  );
}
