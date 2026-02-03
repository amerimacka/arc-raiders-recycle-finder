export const metadata = {
  title: 'About',
  description:
    'Learn what ARC Raiders Recycle Finder does, how it works, and who it is for.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen p-6 max-w-3xl mx-auto space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">About</h1>
        <p className="text-muted-foreground">
          ARC Raiders Recycle Finder is a simple, fan-made tool that helps you
          find the best items to recycle for the materials you need.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">What It Does</h2>
        <p className="text-muted-foreground">
          Search for any material or item and see which items recycle into it.
          Results are ranked by the amount you get per recycle to help you make
          faster, smarter decisions.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Data</h2>
        <p className="text-muted-foreground">
          Item information is collected from public sources and processed into a
          static dataset. The tool is provided as-is and may not always reflect
          the latest in-game changes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p className="text-muted-foreground">
          If you have feedback or corrections, please reach out on the Contact
          page.
        </p>
      </section>
    </main>
  );
}
