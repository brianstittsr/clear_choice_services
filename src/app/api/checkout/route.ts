import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { items } = body; // items should be array of { id, quantity }

    if (!items || !Array.isArray(items)) {
      return NextResponse.json({ error: 'Items are required' }, { status: 400 });
    }

    // For demo, create line items with dummy prices
    // In real app, fetch from database
    const lineItems = items.map((item: { id: string; quantity: number }) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: `Product ${item.id}`,
        },
        unit_amount: 1999, // $19.99
      },
      quantity: item.quantity || 1,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${request.headers.get('origin')}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get('origin')}/products`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 });
  }
}