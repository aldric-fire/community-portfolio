import { z } from "zod";

export const portfolioSchema = z.object({
  title: z.string().trim().min(4).max(120),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/),
  bio: z.string().trim().min(30).max(600),
  course: z.string().trim().min(2).max(100),
  interests: z.array(z.string().trim().min(2).max(40)).min(1).max(8),
});

export const commentSchema = z.object({
  portfolioSlug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/),
  content: z.string().trim().min(8).max(500),
});

export const waitlistSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(180),
  role: z.enum(["student", "professional", "mentor", "recruiter"]),
  useCase: z.string().trim().min(20).max(600),
});
