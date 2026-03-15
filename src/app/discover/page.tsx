import Link from "next/link";

import { portfolios } from "@/lib/mock-data";

type DiscoverProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function normalizeParam(input: string | string[] | undefined): string {
  if (Array.isArray(input)) {
    return input[0] ?? "all";
  }

  return input ?? "all";
}

export default async function DiscoverPage({ searchParams }: DiscoverProps) {
  const params = (await searchParams) ?? {};
  const selectedCourse = normalizeParam(params.course);
  const selectedInterest = normalizeParam(params.interest);

  const filtered = portfolios.filter((portfolio) => {
    const courseMatches = selectedCourse === "all" || portfolio.course === selectedCourse;
    const interestMatches = selectedInterest === "all" || portfolio.interests.some((interest) => interest === selectedInterest);
    return courseMatches && interestMatches;
  });

  const allCourses = [...new Set(portfolios.map((p) => p.course))];
  const allInterests = [...new Set(portfolios.flatMap((p) => p.interests))];

  return (
    <main className="grain-bg min-h-screen px-5 py-6 md:px-10 md:py-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <header className="soft-card rounded-3xl p-5 md:p-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Discovery</p>
          <h1 className="mt-2 text-3xl font-semibold md:text-5xl">Find portfolios by domain and interest</h1>
          <p className="mt-2 text-sm text-muted md:text-base">
            This is the first MVP pass. It will later connect to database-backed search and ranking.
          </p>
          <form className="mt-5 grid gap-3 md:grid-cols-3" method="get">
            <select className="rounded-xl border border-line bg-card p-2 text-sm" name="course" defaultValue={selectedCourse}>
              <option value="all">All courses</option>
              {allCourses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
            <select className="rounded-xl border border-line bg-card p-2 text-sm" name="interest" defaultValue={selectedInterest}>
              <option value="all">All interests</option>
              {allInterests.map((interest) => (
                <option key={interest} value={interest}>
                  {interest}
                </option>
              ))}
            </select>
            <button className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-strong" type="submit">
              Apply Filters
            </button>
          </form>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {filtered.map((portfolio) => (
            <article key={portfolio.slug} className="soft-card rounded-2xl p-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{portfolio.course}</p>
              <h2 className="mt-2 text-2xl font-semibold">{portfolio.ownerName}</h2>
              <p className="mt-2 text-sm text-muted">{portfolio.headline}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {portfolio.interests.map((interest) => (
                  <span key={interest} className="rounded-full border border-line px-3 py-1 text-xs">
                    {interest}
                  </span>
                ))}
              </div>
              <Link className="mt-5 inline-flex rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background" href={`/p/${portfolio.slug}`}>
                Open Portfolio
              </Link>
            </article>
          ))}
          {filtered.length === 0 ? (
            <p className="soft-card rounded-2xl p-5 text-sm text-muted">No portfolios found for this filter set.</p>
          ) : null}
        </section>
      </div>
    </main>
  );
}
