# VLC Padel Club — Sito Premium

Sito vetrina cinematografico per un padel club: hero fullscreen animata,
campo da padel 3D che si costruisce durante lo scroll, sistema di
prenotazione, academy, tornei, community e dashboard giocatore gamificata.

## Stack

- **Next.js 15** (App Router) + **TypeScript** + **Tailwind CSS**
- **Framer Motion** per micro-animazioni, reveal e scroll-linked transforms
- **GSAP** + **Lenis** per lo smooth scroll globale
- **React Three Fiber** + **Three.js** per il campo 3D interattivo
- **Supabase** (predisposto, client in `lib/supabase.ts`)
- **Stripe** (predisposto, client in `lib/stripe.ts` + route `/api/checkout`)

## Avvio

```bash
npm install
npm run dev
```

Apri **http://localhost:3000**.

```bash
npm run build && npm start   # build di produzione
npm run typecheck            # solo controllo tipi
npm run dev:lan               # raggiungibile da telefono sulla stessa Wi-Fi
```

## Struttura

```
app/
  page.tsx              Homepage (assembla tutte le sezioni)
  layout.tsx             Root layout: font, smooth scroll, cursore custom, navbar
  dashboard/page.tsx     Dashboard giocatore (livello, XP, badge, storico)
  booking/page.tsx       Pagina di prenotazione standalone (redirect Stripe)
  api/checkout/route.ts  Crea una Stripe Checkout Session
  api/booking/route.ts   Salva una prenotazione su Supabase
components/
  sections/               Hero, CourtBuilder (campo 3D), ClubStats, Booking,
                          Academy, Tournaments, Community
  three/                  Scena React Three Fiber del campo (PadelCourt.tsx)
  dashboard/              XPBar e componenti dashboard
  ui/                     Primitive riusabili: MagneticButton, GlassCard,
                          AnimatedCounter, RevealText, ParticleField, Countdown
  Navbar.tsx, Footer.tsx, CustomCursor.tsx, SmoothScrollProvider.tsx
lib/
  supabase.ts, stripe.ts  Client predisposti (richiedono le chiavi in .env.local)
  player-data.ts          Dati mock della dashboard giocatore
  utils.ts                Helper (cn, lerp, clamp)
```

## Configurazione Supabase / Stripe

Copia `.env.example` in `.env.local` e compila le chiavi:

```bash
cp .env.example .env.local
```

Senza chiavi configurate, l'app funziona comunque: la sezione prenotazioni
mostra un messaggio "pagamenti in fase di attivazione" invece di rompersi,
e le API restituiscono `501` in modo controllato.

## Nota sugli asset

Le immagini di club/academy/community puntano a Unsplash come placeholder
editoriali. Sostituiscile con foto reali del club in `next.config.js`
(`images.remotePatterns`) e nei rispettivi componenti in `components/sections/`.
La hero usa un background generativo (particelle + gradienti + griglia) al
posto di un video: per aggiungere un video reale del club, inserisci il file
in `public/videos/` e aggiungi un tag `<video>` in `components/sections/Hero.tsx`.

## Il campo 3D

`components/three/PadelCourt.tsx` costruisce il campo progressivamente in
base allo scroll (pavimentazione → linee → pali → rete → vetri →
illuminazione), con parallax al movimento del mouse su desktop e
all'orientamento del dispositivo su mobile. La scena si monta solo quando la
sezione entra nel viewport (IntersectionObserver), per non pesare sul
caricamento iniziale della pagina.

**Nota tecnica**: Next.js 15 con l'App Router usa React 19 anche se il
progetto dichiarasse React 18 — per questo `react`, `react-dom`,
`@react-three/fiber` e `@react-three/drei` sono pinnati alle versioni
compatibili con React 19 (v9.x di fiber/drei). Usare versioni v8.x di
`@react-three/fiber` con Next.js 15 causa un errore runtime
(`ReactCurrentOwner`/`ReactCurrentBatchConfig` undefined).
