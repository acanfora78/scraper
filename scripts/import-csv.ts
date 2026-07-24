/**
 * Script di import CSV rilanciabile da terminale.
 *
 * Uso:
 *   npm run import:csv -- percorso/al/file.csv
 *   npm run seed                      # importa contatti_scafati_seed.csv
 *
 * Il CSV deve avere le stesse colonne del seed:
 *   nome_attività, categoria, telefono, indirizzo, rating,
 *   numero_recensioni, leva_commerciale, stato, note,
 *   data_ultimo_contatto, messaggio_inviato
 *
 * I duplicati (stesso nome attività + telefono) vengono ignorati automaticamente.
 */
import fs from "node:fs";
import path from "node:path";
import { db } from "../lib/db";
import { importaRighe, parseCsv } from "../lib/csv";

function main() {
  const arg = process.argv[2] || "contatti_scafati_seed.csv";
  const filePath = path.isAbsolute(arg) ? arg : path.join(process.cwd(), arg);

  if (!fs.existsSync(filePath)) {
    console.error(`\n❌ File non trovato: ${filePath}\n`);
    console.error("Uso: npm run import:csv -- percorso/al/file.csv\n");
    process.exit(1);
  }

  const text = fs.readFileSync(filePath, "utf-8");
  const righe = parseCsv(text);
  const res = importaRighe(db, righe);

  console.log(`\n📥 Import da: ${path.basename(filePath)}`);
  console.log(`   Righe lette:        ${res.totaleRighe}`);
  console.log(`   ✅ Inseriti:        ${res.inseriti}`);
  console.log(`   ⏭️  Duplicati:       ${res.duplicati}`);
  if (res.ignorati > 0) {
    console.log(`   ⚠️  Ignorati (senza nome): ${res.ignorati}`);
  }
  console.log("");
}

main();
