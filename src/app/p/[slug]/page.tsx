import Link from "next/link";
import { notFound } from "next/navigation";

import { commentsByPortfolioSlug, portfolios } from "@/lib/mock-data";

type PortfolioPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PortfolioPage({ params }: PortfolioPageProps) {
  const { slug } = await params;
  const portfolio = portfolios.find((item) => item.slug === slug);

  if (!portfolio) {
    notFound();
  }

  const comments = commentsByPortfolioSlug[slug] ?? [];

  return (
    <main className="grain-bg min-h-screen px-5 py-6 md:px-10 md:py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <Link href="/discover" className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          Back to discover
        </Link>

        <section className="soft-card rounded-3xl p-5 md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">{portfolio.course}</p>
          <h1 className="mt-2 text-3xl font-semibold md:text-5xl">{portfolio.ownerName}</h1>
          <p className="mt-3 max-w-3xl text-base text-muted">{portfolio.headline}</p>
          <p className="mt-4 max-w-3xl text-sm">{portfolio.bio}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {portfolio.interests.map((interest) => (
              <span key={interest} className="rounded-full border border-line px-3 py-1 text-xs">
                {interest}
              </span>
            ))}
          </div>
        </section>

        <section className="soft-card rounded-3xl p-5 md:p-8">
          <h2 className="text-xl font-semibold">Projects</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {portfolio.projects.map((project) => (
              <article key={project.id} className="rounded-2xl border border-line bg-card p-4">
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm text-muted">{project.summary}</p>
                <a className="mt-3 inline-flex text-sm font-semibold text-brand hover:text-brand-strong" href={project.link} rel="noreferrer" target="_blank">
                  View project
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="soft-card rounded-3xl p-5 md:p-8">
          <h2 className="text-xl font-semibold">Community Q&A</h2>
          <p className="mt-2 text-sm text-muted">Verified users can ask questions and leave practical feedback.</p>
          <div className="mt-4 space-y-3">
            {comments.map((comment) => (
              <article key={comment.id} className="rounded-2xl border border-line bg-card p-4">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{comment.authorName}</p>
                <p className="mt-2 text-sm">{comment.content}</p>
              </article>
            ))}
            {comments.length === 0 ? <p className="text-sm text-muted">No comments yet.</p> : null}
          </div>
        </section>
      </div>
    </main>
  );
}
