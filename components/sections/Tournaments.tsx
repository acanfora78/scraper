"use client";

import { motion } from "framer-motion";
import { Trophy, Crown, Medal } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Countdown from "@/components/ui/Countdown";
import MagneticButton from "@/components/ui/MagneticButton";

const LEADERBOARD = [
  { rank: 1, team: "Fedele / Bruni", points: 2840 },
  { rank: 2, team: "Conti / Ranieri", points: 2715 },
  { rank: 3, team: "Greco / Sala", points: 2603 },
  { rank: 4, team: "Marino / De Luca", points: 2510 },
  { rank: 5, team: "Villa / Ferri", points: 2455 },
];

const BRACKET: { round: string; matches: [string, string][] }[] = [
  {
    round: "Quarti",
    matches: [
      ["Fedele/Bruni", "Ricci/Testa"],
      ["Conti/Ranieri", "Neri/Colombo"],
      ["Greco/Sala", "Bianchi/Rizzo"],
      ["Marino/De Luca", "Villa/Ferri"],
    ],
  },
  {
    round: "Semifinali",
    matches: [
      ["Fedele/Bruni", "Conti/Ranieri"],
      ["Greco/Sala", "Marino/De Luca"],
    ],
  },
  {
    round: "Finale",
    matches: [["Fedele/Bruni", "Greco/Sala"]],
  },
];

const nextTournamentDate = new Date();
nextTournamentDate.setDate(nextTournamentDate.getDate() + 12);

export default function Tournaments() {
  return (
    <section id="tornei" className="relative w-full bg-void py-32">
      <div className="container-premium">
        <div className="mb-16 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Tornei"
            title="La competizione vive qui"
            description="Tornei mensili open, ranking interno stagionale e un circuito agonistico riconosciuto FIP."
          />
          <GlassCard className="flex flex-col items-start gap-4 p-6">
            <span className="eyebrow">Prossimo torneo · Summer Cup</span>
            <Countdown target={nextTournamentDate} />
            <MagneticButton className="mt-1 bg-padel-400 text-void" strength={0.3}>
              Iscriviti ora
            </MagneticButton>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr]">
          {/* Bracket */}
          <GlassCard className="overflow-x-auto p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-smoke">
              <Trophy size={14} className="text-padel-400" /> Tabellone Summer Cup
            </div>
            <div className="flex min-w-[640px] gap-8">
              {BRACKET.map((round, ri) => (
                <div key={round.round} className="flex flex-1 flex-col justify-around gap-6">
                  <p className="text-center text-[11px] uppercase tracking-widest text-padel-400">
                    {round.round}
                  </p>
                  {round.matches.map((match, mi) => (
                    <motion.div
                      key={mi}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-10%" }}
                      transition={{ delay: ri * 0.15 + mi * 0.08, duration: 0.5 }}
                      className="flex flex-col overflow-hidden rounded-xl border border-ivory/10"
                    >
                      {match.map((team, ti) => (
                        <div
                          key={ti}
                          className={`px-3 py-2 text-xs ${
                            ti === 0 ? "bg-ivory/[0.04] text-ivory" : "text-smoke"
                          }`}
                        >
                          {team}
                        </div>
                      ))}
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Leaderboard + MVP */}
          <div className="flex flex-col gap-6">
            <GlassCard className="p-6">
              <div className="mb-4 flex items-center gap-3">
                <Crown size={20} className="text-padel-400" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-smoke">MVP Stagione</p>
                  <p className="font-display text-2xl text-ivory">Marco Fedele</p>
                </div>
              </div>
              <p className="text-sm text-smoke">
                14 vittorie · 92% win rate · miglior giocatore del ranking interno 2026.
              </p>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-smoke">
                <Medal size={14} className="text-padel-400" /> Ranking interno
              </div>
              <ul className="flex flex-col gap-1">
                {LEADERBOARD.map((row) => (
                  <li
                    key={row.rank}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-ivory/[0.03]"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-display text-lg ${
                          row.rank === 1 ? "text-padel-400" : "text-smoke"
                        }`}
                      >
                        {String(row.rank).padStart(2, "0")}
                      </span>
                      <span className="text-ivory">{row.team}</span>
                    </span>
                    <span className="font-mono text-xs text-smoke">{row.points} pt</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
