import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Submission from '@/lib/models/Submission';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { figureName, figureTitle, category, actionTitle, actionDescription, impact, source, submitterEmail } = body;
    const submission = await Submission.create({ figureName, figureTitle, category, actionTitle, actionDescription, impact, source, submitterEmail });
    return NextResponse.json(submission, { status: 201 });
  } catch (err) {
    console.error('[submissions POST]', err);
    return NextResponse.json({ error: 'Failed to save submission' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const submissions = await Submission.find().sort({ createdAt: -1 }).limit(100);
    return NextResponse.json(submissions);
  } catch (err) {
    console.error('[submissions GET]', err);
    return NextResponse.json({ error: 'Failed to fetch submissions' }, { status: 500 });
  }
}
