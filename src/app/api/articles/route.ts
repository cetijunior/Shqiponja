import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Article from '@/lib/models/Article';

function cors(res: NextResponse) {
  res.headers.set('Access-Control-Allow-Origin', '*');
  return res;
}

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get('slug');
  const status = searchParams.get('status');
  const sector = searchParams.get('sector');
  const search = searchParams.get('search');
  const page = parseInt(searchParams.get('page') ?? '1');
  const limit = parseInt(searchParams.get('limit') ?? '50');

  if (slug) {
    const article = await Article.findOne({ slug });
    if (!article) return cors(NextResponse.json({ error: 'Not found' }, { status: 404 }));
    return cors(NextResponse.json(article));
  }

  const filter: Record<string, unknown> = {};
  if (status) filter.status = status;
  if (sector && sector !== 'all') filter.sector = sector;
  if (search) filter.$or = [
    { name: { $regex: search, $options: 'i' } },
    { investor: { $regex: search, $options: 'i' } },
  ];

  const skip = (page - 1) * limit;
  const [articles, total] = await Promise.all([
    Article.find(filter).sort({ featured: -1, createdAt: -1 }).skip(skip).limit(limit),
    Article.countDocuments(filter),
  ]);

  return cors(NextResponse.json({ articles, total, page, pages: Math.ceil(total / limit) }));
}

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const article = await Article.create(body);
  return cors(NextResponse.json(article, { status: 201 }));
}

export async function PUT(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get('slug');
  if (!slug) return NextResponse.json({ error: 'slug required' }, { status: 400 });
  const body = await req.json();
  const article = await Article.findOneAndUpdate({ slug }, body, { new: true, runValidators: true });
  if (!article) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return cors(NextResponse.json(article));
}

export async function DELETE(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get('slug');
  if (!slug) return NextResponse.json({ error: 'slug required' }, { status: 400 });
  const article = await Article.findOneAndDelete({ slug });
  if (!article) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return cors(NextResponse.json({ deleted: true }));
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } });
}
