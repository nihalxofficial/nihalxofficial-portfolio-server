/** Main project categories. A project carries 2-3 of these; "Client Project"
 * is reserved for future client-ready work and only shows in filters when a
 * project actually uses it. */
export const MAIN_CATEGORIES = [
  "E-Commerce",
  "Marketplace",
  "Platform",
  "Dashboard",
  "AI",
  "Content",
  "Client Project",
] as const;

export type MainCategory = (typeof MAIN_CATEGORIES)[number];

/** Fallback for live DB docs saved before `categories` existed: keyed by slug
 * so the public site is correct without a DB edit. A stored `categories`
 * array always wins over this map. */
export const SLUG_CATEGORIES: Record<string, MainCategory[]> = {
  "sparq-electronics-store": ["E-Commerce", "Marketplace", "Dashboard"],
  "rentease-property-rental": ["Marketplace", "Platform", "Dashboard"],
  "hireloop-job-marketplace": ["Marketplace", "Platform", "Dashboard"],
  "petnest-pet-adoption-platform": ["Marketplace", "Platform"],
  "mentora-lms-platform": ["Platform", "Dashboard"],
  "suncart-summer-essentials-store": ["E-Commerce", "Platform"],
  "pixgen-ai-image-gallery": ["AI", "Platform"],
  "dragon-news-portal": ["Content", "Platform"],
  "app-store-downloading-platform": ["Platform", "Marketplace"],
  "bookvibe-book-listing-tracking": ["Platform", "Dashboard"],
  "homecrew-home-services-platform": ["Marketplace", "AI", "Platform"],
  "stash-online-gaming-site": ["Platform", "Dashboard", "Marketplace"],
};

export function isMainCategory(value: unknown): value is MainCategory {
  return typeof value === "string" && (MAIN_CATEGORIES as readonly string[]).includes(value);
}

/** Dedupe, keep main-list order, cap at 3. */
export function cleanCategories(values: unknown): MainCategory[] {
  if (!Array.isArray(values)) return [];
  const picked = new Set(values.filter(isMainCategory));
  return MAIN_CATEGORIES.filter((c) => picked.has(c)).slice(0, 3);
}

/** Resolve a project's categories: stored array > slug fallback > [category]. */
export function resolveCategories(doc: {
  slug?: unknown;
  category?: unknown;
  categories?: unknown;
}): MainCategory[] | string[] {
  const stored = cleanCategories(doc.categories);
  if (stored.length > 0) return stored;
  const bySlug = typeof doc.slug === "string" ? SLUG_CATEGORIES[doc.slug] : undefined;
  if (bySlug) return [...bySlug];
  return typeof doc.category === "string" && doc.category ? [doc.category] : [];
}

/** Return a copy with `categories` always set and `category` = first entry. */
export function withCategories<T extends object>(
  doc: T,
): T & { categories: string[]; category: string } {
  const record = doc as Record<string, unknown>;
  const categories = resolveCategories(record);
  return {
    ...doc,
    categories,
    category: categories[0] ?? (typeof record.category === "string" ? record.category : ""),
  };
}
