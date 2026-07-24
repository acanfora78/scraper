import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

// Percorso del database SQLite locale. Tutto resta sul tuo computer.
const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH =
  process.env.OUTREACH_DB_PATH || path.join(DATA_DIR, "outreach.db");

function initDb(): Database.Database {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
    CREATE TABLE IF NOT EXISTS contatti (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome_attivita        TEXT NOT NULL,
      categoria            TEXT NOT NULL DEFAULT 'Altro',
      telefono             TEXT,
      indirizzo            TEXT,
      rating               REAL,
      numero_recensioni    INTEGER,
      leva_commerciale     TEXT,
      stato                TEXT NOT NULL DEFAULT 'da contattare',
      note                 TEXT,
      data_ultimo_contatto TEXT,
      messaggio_inviato    TEXT,
      created_at           TEXT NOT NULL DEFAULT (datetime('now'))
    );

    -- Chiave anti-duplicati: nome attività (case-insensitive) + telefono normalizzato.
    CREATE UNIQUE INDEX IF NOT EXISTS idx_contatti_dedup
      ON contatti (lower(nome_attivita), COALESCE(telefono, ''));

    CREATE INDEX IF NOT EXISTS idx_contatti_stato ON contatti (stato);
    CREATE INDEX IF NOT EXISTS idx_contatti_categoria ON contatti (categoria);
    CREATE INDEX IF NOT EXISTS idx_contatti_data ON contatti (data_ultimo_contatto);
  `);

  return db;
}

// In dev, Next ricarica i moduli ad ogni modifica: riusiamo una sola connessione.
const globalForDb = globalThis as unknown as { __outreachDb?: Database.Database };

export const db: Database.Database = globalForDb.__outreachDb ?? initDb();

if (process.env.NODE_ENV !== "production") {
  globalForDb.__outreachDb = db;
}
