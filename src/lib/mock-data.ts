import { CommunityComment, Portfolio } from "@/lib/types";

export const portfolios: Portfolio[] = [
  {
    slug: "jordan-kofi-ai-products",
    ownerName: "Jordan Kofi",
    headline: "Building practical AI products for student teams.",
    course: "Computer Science",
    interests: ["AI", "Web", "Open Source"],
    createdAt: "2026-02-10",
    bio: "I help student founders ship product experiments quickly with clear outcomes and measurable adoption.",
    projects: [
      {
        id: "p1",
        title: "Classroom Feedback Copilot",
        summary: "Summarizes raw student feedback into actionable teaching insights.",
        link: "https://example.com/classroom-copilot",
      },
      {
        id: "p2",
        title: "Hackathon Team Matcher",
        summary: "Matches students to hackathon teams by skill coverage and project interest.",
        link: "https://example.com/team-matcher",
      },
    ],
  },
  {
    slug: "mira-ade-design-systems",
    ownerName: "Mira Ade",
    headline: "Designing systems that keep products coherent at scale.",
    course: "Product Design",
    interests: ["UX", "Web"],
    createdAt: "2026-01-18",
    bio: "I work on design systems and accessibility patterns for fast-growing product teams.",
    projects: [
      {
        id: "p3",
        title: "Campus App Design Kit",
        summary: "Reusable design tokens and components for student service products.",
        link: "https://example.com/design-kit",
      },
    ],
  },
  {
    slug: "amina-lee-growth-labs",
    ownerName: "Amina Lee",
    headline: "Testing growth ideas with reliable analytics and experimentation.",
    course: "Marketing",
    interests: ["Fintech", "AI"],
    createdAt: "2025-12-02",
    bio: "I specialize in growth experiments for early-stage products and portfolio storytelling.",
    projects: [
      {
        id: "p4",
        title: "Portfolio CTA Optimizer",
        summary: "Compares call-to-action variants for higher inbound collaboration rates.",
        link: "https://example.com/cta-optimizer",
      },
    ],
  },
];

export const commentsByPortfolioSlug: Record<string, CommunityComment[]> = {
  "jordan-kofi-ai-products": [
    {
      id: "c1",
      authorName: "Tomi O.",
      content: "How did you validate adoption for the team matcher? Would love a short breakdown.",
      createdAt: "2026-03-08T10:00:00Z",
    },
    {
      id: "c2",
      authorName: "Yasmine D.",
      content: "Strong project framing. Consider adding deployment architecture screenshots.",
      createdAt: "2026-03-09T16:42:00Z",
    },
  ],
};
