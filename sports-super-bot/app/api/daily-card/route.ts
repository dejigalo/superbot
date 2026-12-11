import { NextResponse } from 'next/server';
// import { generateLiveCard } from '@/lib/generate-live';

export async function GET() {
  // Uncomment and add keys to go live:
  // const card = await generateLiveCard();
  // return NextResponse.json(card);

  return NextResponse.json({
    message: 'Daily card endpoint ready. Set XAI_API_KEY + ODDS_API_KEY to enable live generation.',
    sample: true,
  });
}
