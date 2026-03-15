import Link from "next/link";
import { redirect } from "next/navigation";

import { waitlistSchema } from "@/server/validation/schemas";

type WaitlistPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

async function joinWaitlist(formData: FormData) {
  "use server";

  const payload = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    role: String(formData.get("role") ?? ""),
    useCase: String(formData.get("useCase") ?? ""),
  };

  const parsed = waitlistSchema.safeParse(payload);
  if (!parsed.success) {
    redirect("/waitlist?status=invalid");
  }

  // TODO: Persist to database (waitlist_signups) and trigger notification workflow.
  redirect("/waitlist?status=success");
}

function getStatusMessage(status: string | string[] | undefined) {
  if (status === "success") {
    return "You are on the waitlist. We will notify you when premium features open.";
  }

  if (status === "invalid") {
    return "Some inputs were invalid. Please review and submit again.";
  }

  return "";
}

export default async function WaitlistPage({ searchParams }: WaitlistPageProps) {
  const params = (await searchParams) ?? {};
  const status = params.status;
  const message = getStatusMessage(status);

  return (
    <main className="grain-bg min-h-screen px-5 py-6 md:px-10 md:py-10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
        <Link href="/" className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
          Back to home
        </Link>

        <section className="soft-card rounded-3xl p-5 md:p-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Commercial Waitlist</p>
          <h1 className="mt-2 text-3xl font-semibold md:text-5xl">Join early access for premium portfolio tools</h1>
          <p className="mt-3 text-sm text-muted md:text-base">
            We are launching monetization in phases. Join to get priority onboarding for premium features.
          </p>

          {message ? <p className="mt-4 rounded-xl border border-line bg-card p-3 text-sm">{message}</p> : null}

          <form action={joinWaitlist} className="mt-6 grid gap-3">
            <input
              className="rounded-xl border border-line bg-card p-3 text-sm"
              name="name"
              type="text"
              placeholder="Full name"
              required
              minLength={2}
              maxLength={80}
            />
            <input
              className="rounded-xl border border-line bg-card p-3 text-sm"
              name="email"
              type="email"
              placeholder="Email address"
              required
            />
            <select className="rounded-xl border border-line bg-card p-3 text-sm" name="role" required defaultValue="">
              <option value="" disabled>
                Choose your role
              </option>
              <option value="student">Student</option>
              <option value="professional">Professional</option>
              <option value="mentor">Mentor</option>
              <option value="recruiter">Recruiter</option>
            </select>
            <textarea
              className="min-h-28 rounded-xl border border-line bg-card p-3 text-sm"
              name="useCase"
              placeholder="What premium feature would help you most?"
              required
              minLength={20}
              maxLength={600}
            />
            <button className="rounded-xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-strong" type="submit">
              Join waitlist
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
