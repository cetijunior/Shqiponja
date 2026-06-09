import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Submission from '@/lib/models/Submission';

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const submission = await Submission.create(body);
  return NextResponse.json(submission, { status: 201 });
}

export async function GET() {
  await connectDB();
  const submissions = await Submission.find().sort({ createdAt: -1 }).limit(100);
  return NextResponse.json(submissions);
}
