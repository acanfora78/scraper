"use client";

import { useState } from "react";
import type { Contatto } from "@/lib/types";
import { generaMessaggio, costruisciLinkWhatsApp } from "@/lib/templates";
import { oggiISO } from "./api";

interface Props {
  contatto: Contatto;
  onClose: () => void;
  // Chiamata quando l'utente conferma "Sì, inviato": aggiorna stato + data + testo.
  onInviato: (patch: {
    stato: "contattato";
    data_ultimo_contatto: string;
    messaggio_inviato: string;
  }) => Promise<void>;
  // Salva soltanto il testo del messaggio come riferimento (senza cambiare stato).
  onSalvaBozza: (messaggio_inviato: string) => Promise<void>;
}

export default function MessaggioModal({
  contatto,
  onClose,
  onInviato,
  onSalvaBozza,
}: Props) {
  const [testo, setTesto] = useState<string>(() =>
    contatto.messaggio_inviato?.trim()
      ? contatto.messaggio_inviato
      : generaMessaggio(contatto.categoria, contatto.leva_commerciale),
  );
  const [chiediConferma, setChiediConferma] = useState(false);
  const [salvataggio, setSalvataggio] = useState(false);

  const numeroMancante = !contatto.telefono?.trim();

  function rigeneraTemplate() {
    setTesto(generaMessaggio(contatto.categoria, contatto.leva_commerciale));
  }

  async function apriWhatsApp() {
    // Salva la bozza come riferimento, poi apre WhatsApp (NON invia nulla).
    try {
      await onSalvaBozza(testo);
    } catch {
      /* non blocca l'apertura del link */
    }
    const link = costruisciLinkWhatsApp(contatto.telefono, testo);
    window.open(link, "_blank", "noopener,noreferrer");
    // Mostra il popup "Hai inviato?" al ritorno.
    setChiediConferma(true);
  }

  async function confermaSi() {
    setSalvataggio(true);
    try {
      await onInviato({
        stato: "contattato",
        data_ultimo_contatto: oggiISO(),
        messaggio_inviato: testo,
      });
      onClose();
    } finally {
      setSalvataggio(false);
    }
  }

  function confermaNo() {
    // Niente da cambiare: chiude il popup, lascia lo stato invariato.
    setChiediConferma(false);
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>{contatto.nome_attivita}</h3>
            <div className="muted" style={{ fontSize: 13 }}>
              <span className="badge">{contatto.categoria}</span>{" "}
              {contatto.telefono || "— nessun telefono —"}
            </div>
          </div>
          <button className="close-x" onClick={onClose} aria-label="Chiudi">
            ×
          </button>
        </div>

        <div className="modal-body">
          {contatto.leva_commerciale && (
            <p className="hint" style={{ marginTop: 0 }}>
              💡 Leva: {contatto.leva_commerciale}
            </p>
          )}

          <label htmlFor="msg">Messaggio (modificabile prima dell&apos;invio)</label>
          <textarea
            id="msg"
            value={testo}
            onChange={(e) => setTesto(e.target.value)}
          />
          <p className="hint">
            Rileggi e correggi pure il testo: nulla parte finché non premi tu
            &quot;invia&quot; dentro WhatsApp.
          </p>

          {numeroMancante && (
            <div className="callout err" style={{ marginTop: 12 }}>
              ⚠️ Questo contatto non ha un numero di telefono: aggiungilo prima
              di aprire WhatsApp.
            </div>
          )}

          {chiediConferma && (
            <div className="confirm-box">
              <p>Hai inviato il messaggio su WhatsApp?</p>
              <div className="row-inline">
                <button
                  className="btn green sm"
                  onClick={confermaSi}
                  disabled={salvataggio}
                >
                  ✅ Sì — segna come contattato
                </button>
                <button
                  className="btn sm"
                  onClick={confermaNo}
                  disabled={salvataggio}
                >
                  No, non ancora
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="modal-foot">
          <button className="btn sm" onClick={rigeneraTemplate}>
            ↺ Rigenera da template
          </button>
          <button
            className="btn green"
            onClick={apriWhatsApp}
            disabled={numeroMancante}
          >
            💬 Apri su WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
