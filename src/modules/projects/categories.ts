/** Default project categories, seeded into the Category collection on first
 * use. After that the dashboard owns them (add / rename / delete), and
 * projects pick 2-3 from whatever is in the DB. "Client Project" is
 * reserved for future client-ready work and only shows in public filters
 * when a project actually uses it. */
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

export function slugifyCategory(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Seed rows for the Category collection, in display order. */
export const DEFAULT_CATEGORIES = MAIN_CATEGORIES.map((name, index) => ({
  name,
  slug: slugifyCategory(name),
  order: index + 1,
  description:
    name === "Client Project"
      ? "Client-ready work, combined with other categories."
      : "",
}));

/** Fallback for live DB docs saved before `categories` existed: keyed by slug
 * so the public site is correct without a DB edit. A stored `categories`
 * array always wins over this map, and names are filtered against the DB
 * category list when one is supplied (so a deleted category disappears). */
export const SLUG_CATEGORIES: Record<string, string[]> = {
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

/**
 * Dedupe, keep the supplied order (DB category order), cap at 3.
 * Without an allowed list, falls back to the default main categories —
 * used only before the Category collection has been seeded.
 */
export function cleanCategories(
  values: unknown,
  allowedOrderedNames?: readonly string[],
): string[] {
  if (!Array.isArray(values)) return [];
  const allowed = allowedOrderedNames ?? MAIN_CATEGORIES;
  const picked = new Set(
    values.filter(
      (v): v is string => typeof v === "string" && allowed.includes(v),
    ),
  );
  return allowed.filter((c) => picked.has(c)).slice(0, 3);
}

/** Resolve a project's categories: stored array > slug fallback > [category]. */
export function resolveCategories(
  doc: {
    slug?: unknown;
    category?: unknown;
    categories?: unknown;
  },
  allowedOrderedNames?: readonly string[],
): string[] {
  const stored = cleanCategories(doc.categories, allowedOrderedNames);
  if (stored.length > 0) return stored;
  const bySlug = typeof doc.slug === "string" ? SLUG_CATEGORIES[doc.slug] : undefined;
  if (bySlug) return cleanCategories(bySlug, allowedOrderedNames);
  if (typeof doc.category === "string" && doc.category) {
    return cleanCategories([doc.category], allowedOrderedNames);
  }
  return [];
}

/** Return a copy with `categories` always set and `category` = first entry. */
export function withCategories<T extends object>(
  doc: T,
  allowedOrderedNames?: readonly string[],
): T & { categories: string[]; category: string } {
  const record = doc as Record<string, unknown>;
  const categories = resolveCategories(record, allowedOrderedNames);
  return {
    ...doc,
    categories,
    category: categories[0] ?? (typeof record.category === "string" ? record.category : ""),
  };
}
