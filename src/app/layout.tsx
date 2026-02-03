import './globals.css';
import type { ReactNode } from 'react';
import Script from 'next/script';
import { Space_Grotesk } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
});

// Root layout component. This wraps all pages and applies global styles.
export const metadata = {
  title: {
    default: 'ARC Raiders Recycle Finder',
    template: '%s | ARC Raiders Recycle Finder',
  },
  description:
    'Find the best items to recycle to get your desired materials in ARC Raiders.',
  openGraph: {
    title: 'ARC Raiders Recycle Finder',
    description:
      'Find the best items to recycle to get your desired materials in ARC Raiders.',
    type: 'website',
    siteName: 'ARC Raiders Recycle Finder',
  },
};

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`min-h-screen antialiased ${spaceGrotesk.className}`}>
        {adsenseClient ? (
          <Script
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
          />
        ) : null}
        {children}
      </body>
    </html>
  );
}
