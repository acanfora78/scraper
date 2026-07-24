#!/bin/bash
# Avviatore per macOS/Linux: doppio click per avviare Outreach Scafati.
cd "$(dirname "$0")" || exit 1

echo "============================================"
echo "  Outreach Scafati - avvio in corso..."
echo "============================================"
echo ""

if ! command -v node >/dev/null 2>&1; then
  echo "[X] Node.js non e' installato."
  echo "    Scaricalo da https://nodejs.org  (versione LTS) e riavvia questo file."
  echo ""
  read -r -p "Premi Invio per chiudere..."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "[1/2] Installazione dipendenze (solo la prima volta, puo' richiedere qualche minuto)..."
  npm install || { echo "[X] Errore durante l'installazione."; read -r -p "Premi Invio per chiudere..."; exit 1; }
fi

if [ ! -f data/outreach.db ]; then
  echo "[2/2] Caricamento contatti di esempio..."
  npm run seed
fi

echo ""
echo "============================================"
echo "  App pronta! Apro il browser su:"
echo "  http://localhost:3000"
echo ""
echo "  Per chiudere l'app: premi Ctrl+C o chiudi questa finestra."
echo "============================================"
echo ""

# Apre il browser dopo qualche secondo, mentre il server parte.
(
  sleep 4
  if command -v open >/dev/null 2>&1; then
    open http://localhost:3000
  elif command -v xdg-open >/dev/null 2>&1; then
    xdg-open http://localhost:3000
  fi
) &

npm run dev
