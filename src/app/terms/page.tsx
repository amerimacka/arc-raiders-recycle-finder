export const metadata = {
  title: 'Terms of Use',
  description: 'Read the terms for using ARC Raiders Recycle Finder.',
};

export default function TermsPage() {
  return (
    <main className="min-h-screen p-6 max-w-3xl mx-auto space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Terms of Use</h1>
        <p className="text-muted-foreground">
          By using this site, you agree to the terms below.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Use of Content</h2>
        <p className="text-muted-foreground">
          This is a fan-made tool. All trademarks and game assets belong to
          their respective owners. Content is provided for informational
          purposes only.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">No Guarantees</h2>
        <p className="text-muted-foreground">
          We strive for accuracy but do not guarantee that all information is
          complete or up to date. Use the tool at your own discretion.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Contact</h2>
        <p className="text-muted-foreground">
          For questions about these terms, please contact us via the Contact
          page.
        </p>
      </section>
    </main>
  );
}
