export type NewsCategory =
  | "இலங்கை"
  | "தமிழகம்"
  | "உலகம்"
  | "வணிகம்"
  | "விளையாட்டு"
  | "கலை";

export type ArticleStatus = "draft" | "published";

export type Article = {
  id: string;
  _id?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: NewsCategory;
  location: string;
  publishedAt: string;
  author: string;
  image: string;
  imageAlt: string;
  isBreaking?: boolean;
  readTime: string;
  body: string[];
  status?: ArticleStatus;
  createdAt?: string;
  updatedAt?: string;
};

export type BreakingNews = {
  id: string;
  _id?: string;
  headline: string;
  slug?: string;
  active: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
};
