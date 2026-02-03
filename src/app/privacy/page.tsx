export const metadata = {
  title: 'Privacy Policy',
  description: 'Read how ARC Raiders Recycle Finder handles data and privacy.',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen p-6 max-w-3xl mx-auto space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="text-muted-foreground">
          Your privacy matters. This page explains what we collect and how it is
          used.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Information We Collect</h2>
        <p className="text-muted-foreground">
          We do not require accounts and do not collect personal information for
          core site features. Basic, anonymized analytics may be collected by
          the hosting provider to understand site performance.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Cookies</h2>
        <p className="text-muted-foreground">
          The site may use cookies for essential functionality. If ads are
          enabled, advertising partners may set additional cookies to deliver
          and measure ads.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p className="text-muted-foreground">
          Questions about privacy? Visit the Contact page to reach us.
        </p>
      </section>
    </main>
  );
}
