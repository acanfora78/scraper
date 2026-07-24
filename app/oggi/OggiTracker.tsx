"use client";

import { useEffect, useState } from "react";
import { fetchOggi, type OggiStats } from "../components/api";

export default function OggiTracker() {
  const [data, setData] = useState<OggiStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [errore, setErrore] = useState<string | null>(null);

  useEffect(() => {
    fetchOggi()
      .then(setData)
      .catch((e) => setErrore(e instanceof Error ? e.message : "Errore"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="muted">Caricamento…</p>;
  if (errore) return <div className="callout err">{errore}</div>;
  if (!data) return null;

  const dataLeggibile = new Date(data.data + "T00:00:00").toLocaleDateString(
    "it-IT",
    { weekday: "long", day: "numeric", month: "long", year: "numeric" },
  );

  const counters = [
    { lbl: "Contattati oggi", num: data.contattati, cls: "accent" },
    { lbl: "Risposte", num: data.risposte, cls: "" },
    { lbl: "Interessati", num: data.interessati, cls: "green" },
    { lbl: "Conversione", num: `${data.conversione}%`, cls: "green" },
  ];

  return (
    <div>
      <h1>Tracker di oggi</h1>
      <p className="subtitle" style={{ textTransform: "capitalize" }}>
        {dataLeggibile}
      </p>

      <div className="counters">
        {counters.map((c) => (
          <div key={c.lbl} className={`counter ${c.cls}`}>
            <div className="num">{c.num}</div>
            <div className="lbl">{c.lbl}</div>
          </div>
        ))}
      </div>

      <div className="callout info">
        {data.contattati === 0 ? (
          <>
            Oggi non hai ancora segnato nessun contatto. Vai in{" "}
            <a href="/" style={{ color: "var(--accent)" }}>
              Dashboard
            </a>{" "}
            e usa il pulsante 💬 Messaggio.
          </>
        ) : (
          <>
            <strong>{data.contattati}</strong> contattati oggi,{" "}
            <strong>{data.risposte}</strong> risposte,{" "}
            <strong>{data.interessati}</strong> interessati ={" "}
            <strong>{data.conversione}%</strong> di conversione.
          </>
        )}
      </div>

      {data.contatti.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Attività</th>
                <th>Categoria</th>
                <th>Telefono</th>
                <th>Stato</th>
              </tr>
            </thead>
            <tbody>
              {data.contatti.map((c) => (
                <tr key={c.id}>
                  <td className="cell-nome">{c.nome_attivita}</td>
                  <td>
                    <span className="badge">{c.categoria}</span>
                  </td>
                  <td className="muted">{c.telefono || "—"}</td>
                  <td className="muted">{c.stato}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
