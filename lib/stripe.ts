import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY;

/**
 * Server-side Stripe client. Predisposto: senza `STRIPE_SECRET_KEY` in
 * `.env.local` rimane `null` e le API restituiscono 501 invece di crashare.
 */
export const stripe = secretKey
  ? new Stripe(secretKey, { apiVersion: "2024-06-20" as Stripe.LatestApiVersion })
  : null;

export const CURRENCY = "eur";
