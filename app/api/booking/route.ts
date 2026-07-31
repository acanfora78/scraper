import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Supabase non configurato. Imposta NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
      },
      { status: 501 }
    );
  }

  const body = await req.json();
  const { courtId, date, startTime, durationMinutes, playerName, playerEmail } = body ?? {};

  if (!courtId || !date || !startTime || !playerName || !playerEmail) {
    return NextResponse.json({ error: "Dati prenotazione incompleti." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      court_id: courtId,
      date,
      start_time: startTime,
      duration_minutes: durationMinutes ?? 90,
      player_name: playerName,
      player_email: playerEmail,
      status: "pending",
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ booking: data });
}
