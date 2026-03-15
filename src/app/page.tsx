import Link from "next/link";

export default function Home() {
  return (
    <main className="grain-bg min-h-screen px-5 py-6 md:px-10 md:py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <header className="soft-card rounded-3xl p-5 md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Portfolio Community MVP
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
            Your portfolio, but with real conversations from your field.
          </h1>
          <p className="mt-4 max-w-3xl text-base text-muted md:text-lg">
            Publish projects, be discovered by course and interests, and invite peer feedback from verified members.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-strong"
              href="/discover"
            >
              Explore Portfolios
            </Link>
            <Link className="rounded-full border border-line px-5 py-2 text-sm font-semibold" href="/waitlist">
              Join Commercial Waitlist
            </Link>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Discover",
              desc: "Find people by course, tools, and interests.",
              href: "/discover",
            },
            {
              title: "Sample Portfolio",
              desc: "See how one public profile is rendered.",
              href: "/p/jordan-kofi-ai-products",
            },
            {
              title: "Moderation Queue",
              desc: "Review flagged community comments.",
              href: "/admin/moderation",
            },
          ].map((card) => (
            <Link key={card.title} href={card.href} className="soft-card rounded-2xl p-5 transition hover:-translate-y-0.5">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Prototype Route</p>
              <h2 className="mt-2 text-xl font-semibold">{card.title}</h2>
              <p className="mt-2 text-sm text-muted">{card.desc}</p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
