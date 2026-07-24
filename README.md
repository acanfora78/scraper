# Outreach Scafati — App locale di outreach commerciale

Strumento interno per **Acanfora Morgan** (digitalizzazione per micro e piccole
attività a Scafati/Pompei e zone limitrofe). Ti fa risparmiare il lavoro di
ricerca e scrittura dei messaggi, lasciandoti **sempre il controllo manuale
dell'invio**.

Gira interamente in locale sul tuo computer (VS Code + `npm run dev`), con
database **SQLite** sul disco. Nessun cloud, nessun servizio esterno a
pagamento.

## ⛔ Vincolo assoluto: nessun invio automatico

L'app **non invia mai messaggi in autonomia**. Nessuna WhatsApp Business API,
nessun invio programmato o massivo. L'unica azione di "invio" è generare un link
`https://wa.me/<numero>?text=<messaggio>` che apri tu con un tap: ti porta dentro
WhatsApp con il messaggio **già scritto ma non ancora inviato** — l'ultimo tap
"invia" lo fai sempre tu, dentro WhatsApp.

## Requisiti

- [Node.js](https://nodejs.org/) 18.18+ (consigliato 20+)
- npm (incluso con Node)

> `better-sqlite3` è un modulo nativo: al primo `npm install` viene compilato.
> Su Windows può servire "Desktop development with C++" (Visual Studio Build
> Tools); su macOS gli Xcode Command Line Tools (`xcode-select --install`).

## Avvio con doppio click (il modo più semplice)

Ti serve solo **Node.js installato** (vedi Requisiti). Poi:

- **Windows** → doppio click su **`avvia.bat`**
- **macOS** → doppio click su **`avvia.command`**
  (la prima volta: tasto destro → *Apri* per superare l'avviso di sicurezza)

Al primo avvio installa tutto da solo, carica i contatti di esempio e **apre il
browser** su `http://localhost:3000`. Dalla seconda volta parte in pochi secondi.
Per chiudere l'app basta chiudere la finestra nera del terminale.

## Avvio da terminale (in alternativa)

```bash
# 1. Installa le dipendenze
npm install

# 2. Carica i contatti iniziali dal CSV seed nel database SQLite
npm run seed

# 3. Avvia l'app in locale
npm run dev
```

Apri **http://localhost:3000** nel browser.

## Usarla dal telefono (stessa rete Wi‑Fi)

```bash
npm run dev:lan
```

Poi dal cellulare apri `http://<ip-del-tuo-pc>:3000` (l'IP del PC lo trovi con
`ipconfig` su Windows o `ifconfig`/Impostazioni di rete su Mac). L'interfaccia è
responsive.

## Funzionalità

- **Dashboard** — tabella filtrabile e ordinabile per categoria/stato, ricerca
  per nome, contatori in alto (totale, da contattare, contattati, interessati,
  clienti attivi, no grazie). Stato e note modificabili al volo.
- **Genera messaggio** — un template per categoria compila automaticamente nome
  attività e leva commerciale. Il testo è **modificabile a mano** prima di
  generare il link WhatsApp.
- **Link WhatsApp** — "Apri su WhatsApp" apre `wa.me` in una nuova scheda; al
  ritorno un popup non invasivo chiede "Hai inviato il messaggio?": se **Sì**,
  lo stato passa a *contattato* e la data ultimo contatto a oggi.
- **Tracker "Oggi"** — quanti contatti hai marcato come contattati oggi, con
  risposte/interessati e tasso di conversione calcolato al volo.
- **Import CSV** — pagina `/import` (o `npm run import:csv`) per aggiungere altri
  CSV con la stessa struttura, senza creare doppioni.
- **Export CSV** — pulsante "Export CSV" per scaricare l'intero database (backup
  o analisi esterna).

## Importare altri CSV

Il CSV deve avere queste colonne (l'ordine non conta):

```
nome_attività, categoria, telefono, indirizzo, rating,
numero_recensioni, leva_commerciale, stato, note,
data_ultimo_contatto, messaggio_inviato
```

- **categoria**: B&B, Ristorante, Parrucchiere, Studio Dentistico,
  Centro Estetico, Fisioterapista, Altro (valori non riconosciuti → *Altro*).
- **stato**: da contattare, contattato, risposto, interessato, no grazie,
  cliente attivo, da verificare (default → *da contattare*).
- I **duplicati** (stesso nome attività + telefono) vengono ignorati.

Dall'interfaccia: pagina **Import**. Da terminale:

```bash
npm run import:csv -- percorso/al/file.csv
```

> ⚠️ Il file `contatti_scafati_seed.csv` incluso nel repo è un **dataset di
> esempio** (42 contatti, numeri di telefono fittizi) per far partire subito
> l'app. Sostituiscilo con il tuo CSV reale e rilancia `npm run seed`, oppure
> importa il tuo file dalla pagina Import.

## Dove sono i dati

Il database SQLite vive in `data/outreach.db` (creato al primo avvio o al primo
`npm run seed`). È **escluso da git** (`.gitignore`): i contatti restano solo sul
tuo computer. Per un backup usa il pulsante **Export CSV** o copia il file
`data/outreach.db`.

## Struttura del progetto

```
app/
  page.tsx                 Dashboard
  oggi/                    Tracker giornaliero
  import/                  Import CSV da UI
  components/              Tabella, modale messaggio, helper client
  api/                     Route API (contatti, stats, oggi, import, export)
lib/
  db.ts                    Connessione e schema SQLite
  templates.ts             Template messaggi + link WhatsApp
  csv.ts                   Import/export CSV
  types.ts                 Tipi, enum categoria/stato
scripts/
  import-csv.ts            Import CSV da terminale (rilanciabile)
contatti_scafati_seed.csv  Dataset di esempio
```

## Comandi

| Comando | Cosa fa |
| --- | --- |
| `npm run dev` | Avvia l'app in locale (hot reload) |
| `npm run dev:lan` | Come sopra, ma raggiungibile dal telefono sulla stessa Wi‑Fi |
| `npm run build` && `npm start` | Build e avvio in produzione locale |
| `npm run seed` | Importa `contatti_scafati_seed.csv` |
| `npm run import:csv -- file.csv` | Importa un CSV a scelta |
