import { NextRequest, NextResponse } from "next/server";
import { stripe, CURRENCY } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  if (!stripe) {
    return NextResponse.json(
      {
        error:
          "Stripe non configurato. Imposta STRIPE_SECRET_KEY in .env.local per abilitare i pagamenti.",
      },
      { status: 501 }
    );
  }

  const body = await req.json();
  const { courtName, date, startTime, durationMinutes, priceCents } = body ?? {};

  if (!courtName || !date || !startTime || !priceCents) {
    return NextResponse.json({ error: "Dati prenotazione mancanti." }, { status: 400 });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: CURRENCY,
          unit_amount: priceCents,
          product_data: {
            name: `${courtName} — ${date} ${startTime}`,
            description: `Prenotazione campo padel, ${durationMinutes} minuti`,
          },
        },
        quantity: 1,
      },
    ],
    success_url: `${req.nextUrl.origin}/booking?success=1`,
    cancel_url: `${req.nextUrl.origin}/booking?canceled=1`,
  });

  return NextResponse.json({ url: session.url });
}
