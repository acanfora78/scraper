import type { Categoria } from "./types";

// Template di partenza per categoria. Tono informale ma professionale, in italiano, con il "Lei".
// Il segnaposto [leva_commerciale] viene sostituito con il punto di leva del contatto.
const TEMPLATES: Record<Categoria, string> = {
  "B&B":
    "Buongiorno, sono Morgan, mi occupo di digitalizzazione per strutture ricettive della zona (sito, prenotazioni dirette, social) con prezzi contenuti e su misura. Ho notato che [leva_commerciale]. Le va se le faccio vedere un esempio concreto? Possiamo anche vederci da vicino e fissare un appuntamento. Grazie.",
  Ristorante:
    "Buongiorno, sono Morgan, mi occupo di digitalizzazione per attività della ristorazione (menu digitale, sito, social) con prezzi contenuti e su misura. Ho notato che [leva_commerciale]. Le va se le faccio vedere un esempio concreto?",
  Parrucchiere:
    "Buongiorno, sono Morgan, mi occupo di digitalizzazione per saloni e centri estetici della zona (prenotazioni online, sito, social) con prezzi contenuti e su misura. Ho notato che [leva_commerciale]. Le va se le faccio vedere un esempio concreto?",
  "Centro Estetico":
    "Buongiorno, sono Morgan, mi occupo di digitalizzazione per saloni e centri estetici della zona (prenotazioni online, sito, social) con prezzi contenuti e su misura. Ho notato che [leva_commerciale]. Le va se le faccio vedere un esempio concreto?",
  "Studio Dentistico":
    "Buongiorno, sono Morgan, mi occupo di digitalizzazione per studi professionali della zona (sito, prenotazioni online) con prezzi contenuti e su misura. Ho notato che [leva_commerciale]. Le va se le faccio vedere un esempio concreto?",
  Fisioterapista:
    "Buongiorno, sono Morgan, mi occupo di digitalizzazione per studi professionali della zona (sito, prenotazioni online) con prezzi contenuti e su misura. Ho notato che [leva_commerciale]. Le va se le faccio vedere un esempio concreto?",
  Altro:
    "Buongiorno, sono Morgan, mi occupo di digitalizzazione per le attività della zona (sito, prenotazioni online, social) con prezzi contenuti e su misura. Ho notato che [leva_commerciale]. Le va se le faccio vedere un esempio concreto?",
};

/**
 * Genera il messaggio personalizzato per un contatto.
 * Se la leva commerciale è vuota, la frase "Ho notato che [...]" viene omessa
 * per non lasciare un buco nel testo.
 */
export function generaMessaggio(
  categoria: Categoria,
  leva_commerciale: string | null | undefined,
): string {
  const template = TEMPLATES[categoria] ?? TEMPLATES.Altro;
  const leva = (leva_commerciale ?? "").trim();

  if (leva) {
    return template.replace("[leva_commerciale]", leva);
  }

  // Nessuna leva: rimuovo l'intera frase "Ho notato che [leva_commerciale]. "
  return template.replace(/Ho notato che \[leva_commerciale\]\.\s*/g, "");
}

/**
 * Normalizza un numero di telefono per il link wa.me:
 * rimuove spazi, trattini, parentesi e il "+" iniziale.
 * Se non c'è prefisso internazionale, assume l'Italia (+39).
 */
export function normalizzaTelefono(telefono: string | null | undefined): string {
  if (!telefono) return "";
  let n = telefono.replace(/[^\d+]/g, "");
  if (n.startsWith("+")) {
    return n.slice(1);
  }
  if (n.startsWith("00")) {
    return n.slice(2);
  }
  // Numero nazionale italiano senza prefisso → aggiungo 39.
  if (n.startsWith("39")) {
    return n;
  }
  return "39" + n;
}

/**
 * Costruisce il link WhatsApp click-to-chat.
 * NON invia nulla: apre solo WhatsApp con il messaggio già scritto.
 */
export function costruisciLinkWhatsApp(
  telefono: string | null | undefined,
  messaggio: string,
): string {
  const numero = normalizzaTelefono(telefono);
  const testo = encodeURIComponent(messaggio);
  return `https://wa.me/${numero}?text=${testo}`;
}
