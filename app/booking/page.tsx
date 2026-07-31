import { CheckCircle2, XCircle } from "lucide-react";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Prenota un campo — VLC Padel Club",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; canceled?: string }>;
}) {
  const params = await searchParams;
  return (
    <main className="min-h-screen w-full bg-void pt-32">
      {params.success && (
        <div className="container-premium mb-4">
          <div className="flex items-center gap-3 rounded-2xl border border-padel-400/40 bg-padel-400/10 px-6 py-4 text-padel-300">
            <CheckCircle2 size={18} />
            Pagamento completato: prenotazione confermata. A presto in campo!
          </div>
        </div>
      )}
      {params.canceled && (
        <div className="container-premium mb-4">
          <div className="flex items-center gap-3 rounded-2xl border border-ivory/15 bg-ivory/5 px-6 py-4 text-smoke">
            <XCircle size={18} />
            Pagamento annullato. Puoi riprovare quando vuoi.
          </div>
        </div>
      )}
      <Booking />
      <Footer />
    </main>
  );
}
