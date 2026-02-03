"use client";

// Home page of the ARC Raiders recycle helper app.
// This page provides a search bar with autocomplete suggestions. When a suggestion
// is selected, the user is taken to the details page for that item.

import { useEffect, useRef, useState } from 'react';
import { getAllItems } from '@/lib/items';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

type Suggestion = { id: string; name: string; image: string };

function pickName(name: string | Record<string, string>, lang = 'en'): string {
  if (typeof name === 'string') return name;
  return name[lang] || name['en'] || Object.values(name)[0] || '';
}

export default function Home() {
  const allItems = getAllItems();
  const typePriority = ['basic material', 'topside material', 'refined material'];
  const typeRank = new Map(typePriority.map((type, index) => [type, index]));
  const rankOrUnknown = (type: string | null | undefined) => {
    if (!type) return undefined;
    return typeRank.get(type.toLowerCase());
  };
  const hashId = (value: string) => {
    let hash = 0;
    for (let i = 0; i < value.length; i += 1) {
      hash = (hash * 31 + value.charCodeAt(i)) | 0;
    }
    return Math.abs(hash);
  };
  const sortedItems = [...allItems].sort((a, b) => {
    const aRank = rankOrUnknown(a.type);
    const bRank = rankOrUnknown(b.type);
    if (aRank !== undefined || bRank !== undefined) {
      if (aRank === undefined) return 1;
      if (bRank === undefined) return -1;
      if (aRank !== bRank) return aRank - bRank;
      const aName = pickName(a.name);
      const bName = pickName(b.name);
      return aName.localeCompare(bName);
    }
    return hashId(a.id) - hashId(b.id);
  });
  const recyclingItems = sortedItems.filter(
    (item) => rankOrUnknown(item.type) !== undefined
  );
  const otherItems = sortedItems.filter(
    (item) => rankOrUnknown(item.type) === undefined
  );
  const [q, setQ] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);

  // Fetch suggestions when the query changes. Debounce requests to avoid
  // making too many API calls.
  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    const trimmed = q.trim();
    if (!trimmed) {
      setSuggestions([]);
      return;
    }
    timer.current = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/suggest?q=${encodeURIComponent(trimmed)}`);
        const data = await res.json();
        setSuggestions(data.suggestions || []);
        setOpen(true);
      } catch (err) {
        console.error('Failed to fetch suggestions', err);
      }
    }, 150);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [q]);

  function goToItem(id: string) {
    window.location.href = `/item/${encodeURIComponent(id)}`;
  }

  return (
    <main className="min-h-screen p-6 max-w-5xl mx-auto space-y-10">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold">ARC Raiders Recycle Finder</h1>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/recycle_finder_logo.png"
            alt="ARC Raiders Recycle Finder logo"
            className="h-[4.5rem] w-auto"
          />
        </div>
        <p className="text-muted-foreground">
          Search a material or item and see what to recycle for the best yield.
        </p>
      </header>

      <Card>
        <CardHeader className="space-y-1">
          <CardTitle className="text-xl">Search</CardTitle>
          <p className="text-sm text-muted-foreground">
            Start typing to see matching items and jump straight to a detail page.
          </p>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <label htmlFor="item-search" className="sr-only">
              Search for an item
            </label>
            <Input
              id="item-search"
              placeholder="Search (e.g., Arc Power Cell)"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setOpen(true)}
              onBlur={() => setTimeout(() => setOpen(false), 150)}
            />
            {open && suggestions.length > 0 && (
              <Card className="absolute mt-2 w-full shadow-lg z-10 max-h-80 overflow-y-auto">
                <CardContent className="p-1">
                  {suggestions.map((s) => (
                    <Button
                      key={s.id}
                      variant="ghost"
                      type="button"
                      className="w-full justify-start gap-3 px-3 py-2 h-auto"
                      onMouseDown={() => goToItem(s.id)}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={s.image}
                        alt={s.name}
                        className="w-10 h-10 object-contain"
                      />
                      <span className="font-medium">{s.name}</span>
                    </Button>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </CardContent>
      </Card>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Items Acquired Through Recycling
          </h2>
          <Badge variant="secondary">{recyclingItems.length} items</Badge>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {recyclingItems.map((item) => {
            const name = pickName(item.name);
            return (
              <Button
                key={item.id}
                type="button"
                variant="ghost"
                className="h-auto w-full aspect-square flex flex-col items-center justify-center gap-1 p-1 text-center border border-transparent hover:border-border"
                onClick={() => goToItem(item.id)}
                title={name}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={name}
                  className="w-20 h-20 object-contain"
                />
                <span className="w-full text-sm font-medium leading-tight break-words whitespace-normal text-center">
                  {name}
                </span>
              </Button>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            Items Not Possible to Acquire Through Recycling
          </h2>
          <Badge variant="secondary">{otherItems.length} items</Badge>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {otherItems.map((item) => {
            const name = pickName(item.name);
            return (
              <Button
                key={item.id}
                type="button"
                variant="ghost"
                className="h-auto w-full aspect-square flex flex-col items-center justify-center gap-1 p-1 text-center border border-transparent hover:border-border"
                onClick={() => goToItem(item.id)}
                title={name}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={name}
                  className="w-20 h-20 object-contain"
                />
                <span className="w-full text-sm font-medium leading-tight break-words whitespace-normal text-center">
                  {name}
                </span>
              </Button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
