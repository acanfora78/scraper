import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Outreach Scafati — Acanfora Morgan",
  description:
    "Strumento interno di outreach commerciale: contatti, messaggi WhatsApp personalizzati e tracker conversioni.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body>
        <header className="topbar">
          <div className="topbar-inner">
            <Link href="/" className="brand">
              📇 Outreach <span className="brand-accent">Scafati</span>
            </Link>
            <nav className="nav">
              <Link href="/">Dashboard</Link>
              <Link href="/oggi">Oggi</Link>
              <Link href="/import">Import</Link>
              <a href="/api/export">Export CSV</a>
            </nav>
          </div>
        </header>
        <main className="main">{children}</main>
        <footer className="footer">
          Strumento interno · nessun invio automatico · l&apos;ultimo tap
          &quot;invia&quot; lo fai sempre tu dentro WhatsApp
        </footer>
      </body>
    </html>
  );
}
