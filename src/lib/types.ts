export type Course =
  | "Computer Science"
  | "Software Engineering"
  | "Product Design"
  | "Data Science"
  | "Marketing";

export type Interest =
  | "AI"
  | "Web"
  | "Mobile"
  | "Fintech"
  | "Open Source"
  | "UX";

export type PortfolioProject = {
  id: string;
  title: string;
  summary: string;
  link: string;
};

export type Portfolio = {
  slug: string;
  ownerName: string;
  headline: string;
  course: Course;
  interests: Interest[];
  createdAt: string;
  bio: string;
  projects: PortfolioProject[];
};

export type CommunityComment = {
  id: string;
  authorName: string;
  content: string;
  createdAt: string;
  flagged?: boolean;
};
