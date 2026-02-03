import { NextResponse } from 'next/server';
import { getAllItems } from '@/lib/items';

// Helper to coerce a name property into a string. If the name is an object
// (as in the RaidTheory dataset), attempt to select the English value or
// fall back to the first available translation. If the name is already a
// string (as in the sample data), return it verbatim.
function pickName(name: string | Record<string, string>, lang = 'en'): string {
  if (typeof name === 'string') return name;
  return name[lang] || name['en'] || Object.values(name)[0] || '';
}

// API route to return autocomplete suggestions based on a search query.
// It supports simple case-insensitive substring matching against item names.
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').toLowerCase().trim();
  if (!q) {
    return NextResponse.json({ suggestions: [] });
  }
  const items = getAllItems();
  const matches = items
    .filter((x) => {
      const name = pickName(x.name).toLowerCase();
      return name.includes(q);
    })
    .slice(0, 12)
    .map((x) => ({ id: x.id, name: pickName(x.name), image: x.image }));
  return NextResponse.json({ suggestions: matches });
}