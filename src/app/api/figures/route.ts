import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Figure from '@/lib/models/Figure';
import { FIGURES_SEED } from '@/lib/figures-seed';

async function ensureSeeded() {
  const count = await Figure.countDocuments();
  if (count === 0) {
    await Figure.insertMany(FIGURES_SEED);
  }
}

export async function GET(req: NextRequest) {
  await connectDB();
  await ensureSeeded();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  const category = searchParams.get('category');
  const period = searchParams.get('period') ?? 'all-time';
  const view = searchParams.get('view') ?? 'all';

  if (id) {
    const figure = await Figure.findOne({ figureId: id });
    if (!figure) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(figure);
  }

  const filter: Record<string, unknown> = {};
  if (category && category !== 'all') filter.category = category;
  if (view === 'heroes') filter.score = { $gt: 0 };
  if (view === 'watch') filter.score = { $lt: 0 };

  const sortKey = period === 'weekly' ? 'weeklyScore' : period === 'monthly' ? 'monthlyScore' : period === 'yearly' ? 'yearlyScore' : 'score';
  const figures = await Figure.find(filter).sort({ [sortKey]: -1 });
  return NextResponse.json(figures);
}

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const figure = await Figure.create(body);
  return NextResponse.json(figure, { status: 201 });
}

export async function PUT(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
  const body = await req.json();
  const figure = await Figure.findOneAndUpdate({ figureId: id }, body, { new: true });
  if (!figure) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json(figure);
}

export async function DELETE(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
  await Figure.findOneAndDelete({ figureId: id });
  return NextResponse.json({ deleted: true });
}
