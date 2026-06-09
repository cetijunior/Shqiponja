import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Submission from '@/lib/models/Submission';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const query = status ? { status } : {};
    const submissions = await Submission.find(query).sort({ createdAt: -1 }).limit(200);
    return NextResponse.json(submissions);
  } catch (err) {
    console.error('[submissions GET]', err);
    return NextResponse.json({ error: 'Failed to fetch submissions' }, { status: 500 });
  }
}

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

export async function PATCH(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    const { status } = await req.json();
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }
    const updated = await Submission.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(updated);
  } catch (err) {
    console.error('[submissions PATCH]', err);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    await Submission.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[submissions DELETE]', err);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
