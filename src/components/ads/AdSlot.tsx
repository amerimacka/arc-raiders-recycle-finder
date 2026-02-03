"use client";

import { useEffect } from 'react';
import { cn } from '@/lib/utils';

type AdSlotProps = {
  slot: string;
  className?: string;
  format?: string;
  fullWidthResponsive?: boolean;
};

export default function AdSlot({
  slot,
  className,
  format = 'auto',
  fullWidthResponsive = true,
}: AdSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  useEffect(() => {
    if (!client) return;
    try {
      (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle =
        (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle || [];
      (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle?.push({});
    } catch (err) {
      // Ignore AdSense errors to avoid breaking the page.
    }
  }, [client]);

  if (!client) return null;

  return (
    <div className={cn('w-full', className)}>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
      />
    </div>
  );
}
