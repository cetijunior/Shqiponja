import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Article from '@/lib/models/Article';

export const dynamic = 'force-dynamic';

export async function GET() {
  await connectDB();
  const [total, contested, all] = await Promise.all([
    Article.countDocuments({ status: 'published' }),
    Article.countDocuments({ status: 'published', isContro: true }),
    Article.find({ status: 'published' }, 'value'),
  ]);

  const totalValue = (() => {
    let sum = 0;
    for (const a of all) {
      const m = String(a.value).match(/[\d,.]+/);
      if (m) {
        const n = parseFloat(m[0].replace(/,/g, ''));
        if (!isNaN(n)) sum += n;
      }
    }
    if (sum === 0) return '—';
    if (sum >= 1000) return `€${(sum / 1000).toFixed(1)}B`;
    return `€${sum.toFixed(0)}M`;
  })();

  return NextResponse.json({ total, totalValue, contested });
}
