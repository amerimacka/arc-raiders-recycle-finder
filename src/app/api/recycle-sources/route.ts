import { NextResponse } from 'next/server';
import { findItemsThatRecycleTo, findItemById } from '@/lib/items';

// Coerce a name or description property into a string. For objects, try
// selecting the specified language or fall back to English/first entry.
function pickText(value: string | Record<string, string> | undefined, lang = 'en'): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value['en'] || Object.values(value)[0] || '';
}

// API route to return a ranked list of items that recycle into a target material.
// The target material is specified by the `targetId` query parameter. Results
// include the quantity of the material produced per recycle and are sorted
// descending by that quantity.
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const targetId = searchParams.get('targetId');
  if (!targetId) {
    return NextResponse.json(
      { error: 'Missing targetId' },
      { status: 400 }
    );
  }
  const target = findItemById(targetId);
  if (!target) {
    return NextResponse.json(
      { error: 'Unknown targetId' },
      { status: 404 }
    );
  }
  const ranked = findItemsThatRecycleTo(targetId).map((r) => {
    const item = r.item;
    return {
      id: item.id,
      name: pickText(item.name),
      description: pickText(item.description),
      image: item.image,
      rarity: item.rarity ?? null,
      type: item.type ?? null,
      value: item.value ?? null,
      weightKg: item.weightKg ?? null,
      stackSize: item.stackSize ?? null,
      updatedAt: item.updatedAt ?? null,
      qtyPerRecycle: r.qtyPerRecycle,
    };
  });
  const targetOut = {
    id: target.id,
    name: pickText(target.name),
    description: pickText(target.description),
    image: target.image,
    rarity: target.rarity ?? null,
    type: target.type ?? null,
    value: target.value ?? null,
    weightKg: target.weightKg ?? null,
    stackSize: target.stackSize ?? null,
    updatedAt: target.updatedAt ?? null,
    recyclesInto: target.recyclesInto ?? null,
    salvagesInto: target.salvagesInto ?? null,
  };
  return NextResponse.json({ target: targetOut, rankedSources: ranked });
}