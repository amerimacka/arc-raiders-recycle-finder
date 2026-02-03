"use client";

// Item detail page. Displays the target material and a ranked list of items
// that recycle into it. Each result links to its own detail page to allow
// users to chain queries (e.g., finding the best sources for component items).

import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import AdSlot from '@/components/ads/AdSlot';

type RankedSource = {
  id: string;
  name: string;
  description?: string;
  image: string;
  rarity: string | null;
  type: string | null;
  value: number | null;
  weightKg: number | null;
  stackSize: number | null;
  updatedAt: string | null;
  qtyPerRecycle: number;
};

export default function ItemPage({ params }: { params: { id: string } }) {
  const [target, setTarget] = useState<{
    id: string;
    name: string;
    description?: string;
    image: string;
    rarity: string | null;
    type: string | null;
    value: number | null;
    weightKg: number | null;
    stackSize: number | null;
    updatedAt: string | null;
    recyclesInto: Record<string, number | undefined> | null;
    salvagesInto: Record<string, number | undefined> | null;
  } | null>(null);
  const [sources, setSources] = useState<RankedSource[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          `/api/recycle-sources?targetId=${encodeURIComponent(params.id)}`
        );
        const data = await res.json();
        if (!res.ok) {
          setError(data?.error || 'Something went wrong');
          return;
        }
        setTarget(data.target);
        setSources(data.rankedSources || []);
      } catch (err) {
        setError('Failed to fetch data');
      }
    })();
  }, [params.id]);

  if (error) {
    return <div className="p-6">Error: {error}</div>;
  }
  if (!target) {
    return <div className="p-6">Loading...</div>;
  }

  const recycleEntries = target.recyclesInto
    ? Object.entries(target.recyclesInto)
    : [];
  const salvageEntries = target.salvagesInto
    ? Object.entries(target.salvagesInto)
    : [];

  return (
    <TooltipProvider>
      <main className="min-h-screen p-6 max-w-4xl mx-auto space-y-6">
        <div>
          <Button
            variant="link"
            className="p-0 h-auto text-sm"
            onClick={() => (window.location.href = '/')}
          >
            ← Back
          </Button>
        </div>

        <Card>
          <CardContent className="p-6 flex flex-col sm:flex-row gap-4 sm:items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={target.image}
              alt={target.name}
              className="w-20 h-20 object-contain"
            />
            <div className="space-y-2">
              <h1 className="text-3xl font-bold">{target.name}</h1>
              <div className="flex flex-wrap gap-2">
                {target.rarity && (
                  <Badge variant="secondary" className="capitalize">
                    {target.rarity}
                  </Badge>
                )}
                {target.type && (
                  <Badge variant="outline" className="capitalize">
                    {target.type}
                  </Badge>
                )}
              </div>
              {target.description && (
                <p className="text-sm text-muted-foreground max-w-prose">
                  {target.description}
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Stats</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              {(target.value !== null ||
                target.weightKg !== null ||
                target.stackSize !== null ||
                target.updatedAt) && (
                <Table>
                  <TableBody>
                    {target.value !== null && (
                      <TableRow>
                        <TableCell className="font-medium">Value</TableCell>
                        <TableCell className="text-right">{target.value}</TableCell>
                      </TableRow>
                    )}
                    {target.weightKg !== null && (
                      <TableRow>
                        <TableCell className="font-medium">Weight</TableCell>
                        <TableCell className="text-right">
                          {target.weightKg} kg
                        </TableCell>
                      </TableRow>
                    )}
                    {target.stackSize !== null && (
                      <TableRow>
                        <TableCell className="font-medium">Stack Size</TableCell>
                        <TableCell className="text-right">{target.stackSize}</TableCell>
                      </TableRow>
                    )}
                    {target.updatedAt && (
                      <TableRow>
                        <TableCell className="font-medium">Updated</TableCell>
                        <TableCell className="text-right">{target.updatedAt}</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}
              {target.value === null &&
                target.weightKg === null &&
                target.stackSize === null &&
                !target.updatedAt && (
                  <p className="text-sm text-muted-foreground">
                    No stats available for this item.
                  </p>
                )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recycling Output</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              {recycleEntries.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold">Recycles Into</h3>
                  <Table>
                    <TableBody>
                      {recycleEntries.map(([id, qty]) => (
                        <TableRow key={id}>
                          <TableCell className="font-medium">{id}</TableCell>
                          <TableCell className="text-right">{qty}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
              {salvageEntries.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold">Salvages Into</h3>
                  <Table>
                    <TableBody>
                      {salvageEntries.map(([id, qty]) => (
                        <TableRow key={id}>
                          <TableCell className="font-medium">{id}</TableCell>
                          <TableCell className="text-right">{qty}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
              {recycleEntries.length === 0 && salvageEntries.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No recycle or salvage output listed.
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Best items to recycle (ranked)
            </h2>
            <Badge variant="secondary">{sources.length} sources</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Sorted by units gained per recycle.
          </p>
          <div className="space-y-3">
            {sources.length === 0 && (
              <Card>
                <CardContent className="p-4 text-sm text-muted-foreground">
                  No recycle sources found for this item.
                </CardContent>
              </Card>
            )}
            {sources.map((s) => (
              <Card key={s.id}>
                <CardContent className="p-4 flex flex-col sm:flex-row gap-4 sm:items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image}
                    alt={s.name}
                    className="w-14 h-14 object-contain"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="font-semibold">{s.name}</div>
                    <div className="flex flex-wrap gap-2">
                      {s.rarity && (
                        <Badge variant="secondary" className="capitalize">
                          {s.rarity}
                        </Badge>
                      )}
                      {s.type && (
                        <Badge variant="outline" className="capitalize">
                          {s.type}
                        </Badge>
                      )}
                    </div>
                    {s.description && (
                      <p className="text-sm text-muted-foreground">
                        {s.description}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">
                        +{s.qtyPerRecycle} per recycle
                      </span>
                      {s.weightKg !== null && s.weightKg > 0 && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="cursor-help underline decoration-dotted">
                              {(s.qtyPerRecycle / (s.weightKg || 1)).toFixed(2)} per kg
                            </span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Units gained per kilogram of item weight.</p>
                          </TooltipContent>
                        </Tooltip>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() =>
                      (window.location.href = `/item/${encodeURIComponent(s.id)}`)
                    }
                  >
                    View
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <AdSlot
            slot="0000000000"
            className="mt-6"
          />
        </section>
      </main>
    </TooltipProvider>
  );
}
