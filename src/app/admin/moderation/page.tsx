const flaggedItems = [
  {
    id: "f1",
    author: "anonymous-user",
    reason: "Potential spam links",
    excerpt: "Check this crypto opportunity now...",
  },
  {
    id: "f2",
    author: "dev-feedback-pro",
    reason: "Personal attack",
    excerpt: "This project is useless and nobody should hire you.",
  },
];

export default function ModerationPage() {
  return (
    <main className="grain-bg min-h-screen px-5 py-6 md:px-10 md:py-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
        <header className="soft-card rounded-3xl p-5 md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Admin</p>
          <h1 className="mt-2 text-3xl font-semibold md:text-4xl">Moderation Queue</h1>
          <p className="mt-2 text-sm text-muted">
            Prototype queue. This route will be role-protected when auth and role claims are wired.
          </p>
        </header>

        <section className="space-y-3">
          {flaggedItems.map((item) => (
            <article key={item.id} className="soft-card rounded-2xl p-5">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">Flag reason: {item.reason}</p>
              <p className="mt-2 text-sm">{item.excerpt}</p>
              <p className="mt-2 text-xs text-muted">Reported author: {item.author}</p>
              <div className="mt-3 flex gap-2">
                <button className="rounded-lg bg-foreground px-3 py-2 text-xs font-semibold text-background">Hide</button>
                <button className="rounded-lg border border-line px-3 py-2 text-xs font-semibold">Dismiss</button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
