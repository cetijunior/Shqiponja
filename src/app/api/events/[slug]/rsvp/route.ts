import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Event from '@/lib/models/Event';

export async function POST(req: NextRequest, { params }: { params: { slug: string } }) {
  await connectDB();
  const { slug } = params;
  const body = await req.json().catch(() => ({}));
  const undo = body.undo === true;

  const event = await Event.findOneAndUpdate(
    { slug },
    { $inc: { rsvpCount: undo ? -1 : 1 } },
    { new: true }
  );
  if (!event) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ rsvpCount: Math.max(0, event.rsvpCount) });
}
