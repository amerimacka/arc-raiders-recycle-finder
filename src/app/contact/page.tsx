export const metadata = {
  title: 'Contact',
  description: 'Contact the ARC Raiders Recycle Finder team.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen p-6 max-w-3xl mx-auto space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Contact</h1>
        <p className="text-muted-foreground">
          We welcome feedback, corrections, and suggestions.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">How To Reach Us</h2>
        <p className="text-muted-foreground">
          Email: contact@example.com
        </p>
        <p className="text-muted-foreground">
          We typically respond within 3-5 business days.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Corrections</h2>
        <p className="text-muted-foreground">
          If you notice incorrect item data or missing images, include the item
          name and a link to a reliable source so we can verify and update the
          listing.
        </p>
      </section>
    </main>
  );
}
