// Stripe skeleton for Lite/Pro
// Install: npm install stripe
// Set STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET

import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-11-20.acacia' });

export async function createCheckoutSession(priceId: string, userId: string) {
  return stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/pricing`,
    metadata: { userId },
  });
}

export async function handleWebhook(body: string, signature: string) {
  const event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET || '');
  // Handle checkout.session.completed, customer.subscription.updated, etc.
  // Update user tier in your database (Lite -> Pro)
  return event;
}

// Suggested price IDs (create in Stripe dashboard):
// - pro_monthly: $29/mo for full access
