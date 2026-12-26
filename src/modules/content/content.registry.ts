import type { Model } from "mongoose";
import { z } from "zod";
import { AboutModel } from "../about/about.model";
import { BlogPostModel } from "../posts/posts.model";
import { CertificationModel } from "../certifications/certifications.model";
import { EducationModel } from "../education/education.model";
import { ExperienceModel } from "../experience/experience.model";
import { HeroModel } from "../hero/hero.model";
import { NavigationModel } from "../navigation/navigation.model";
import { ProjectModel } from "../projects/projects.model";
import { SectionModel } from "../sections/sections.model";
import { ServiceModel } from "../services/services.model";
import { SiteSettingsModel } from "../settings/settings.model";
import { SkillModel } from "../skills/skills.model";
import { StatisticModel } from "../statistics/statistics.model";
import { TestimonialModel } from "../testimonials/testimonials.model";

/**
 * Single source of truth for the dashboard.
 *
 * Every content type is described once: which model it uses, which fields the
 * dashboard may write, and how each field is validated. The CRUD endpoints and
 * the derived zod schemas are generated from this registry, so a new field or
 * entity only ever needs to be added here.
 */

export type FieldKind =
  | "string"
  | "text"
  | "slug"
  | "url"
  | "asset"
  | "assetList"
  | "list"
  | "boolean"
  | "number"
  | "enum"
  | "categories"
  | "date"
  | "object"
  | "objectList";

export interface FieldDef {
  name: string;
  kind: FieldKind;
  required?: boolean;
  options?: readonly string[];
  children?: readonly FieldDef[];
  max?: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyModel = Model<any>;

export interface EntityDef {
  key: string;
  label: string;
  model: AnyModel;
  /** One document only (hero, about, settings): PUT upserts instead of POST. */
  singleton?: boolean;
  fields: readonly FieldDef[];
  sort: Record<string, 1 | -1>;
  search: readonly string[];
  /** Field used for human readable labels in lists and delete confirmations. */
  titleField: string;
}

const ordered: FieldDef[] = [
  { name: "order", kind: "number" },
  { name: "isVisible", kind: "boolean" },
];

const seoFields: FieldDef = {
  name: "seo",
  kind: "object",
  children: [
    { name: "title", kind: "string" },
    { name: "description", kind: "text" },
  ],
};

const linkFields = (prefix: string): FieldDef => ({
  name: prefix,
  kind: "object",
  children: [
    { name: "label", kind: "string" },
    { name: "href", kind: "string" },
  ],
});

const ENTITIES: EntityDef[] = [
  {
    key: "projects",
    label: "Projects",
    model: ProjectModel,
    titleField: "title",
    sort: { order: 1, createdAt: -1 },
    search: ["title", "slug", "category", "categories"],
    fields: [
      { name: "title", kind: "string", required: true, max: 160 },
      { name: "slug", kind: "slug", required: true },
      { name: "shortDescription", kind: "string", required: true, max: 300 },
      { name: "description", kind: "text" },
      { name: "thumbnailUrl", kind: "asset" },
      { name: "screenshots", kind: "assetList" },
      { name: "categories", kind: "categories" },
      { name: "techStack", kind: "list" },
      { name: "features", kind: "list" },
      { name: "challenges", kind: "text" },
      { name: "improvements", kind: "text" },
      { name: "liveUrl", kind: "url" },
      { name: "sourceUrl", kind: "url" },
      { name: "documentationUrl", kind: "url" },
      { name: "videoUrl", kind: "url" },
      { name: "downloadUrl", kind: "asset" },
      { name: "isFeatured", kind: "boolean" },
      { name: "isPublished", kind: "boolean" },
      seoFields,
      ...ordered,
    ],
  },
  {
    key: "posts",
    label: "Blog posts",
    model: BlogPostModel,
    titleField: "title",
    sort: { publishedAt: -1, createdAt: -1 },
    search: ["title", "slug", "category"],
    fields: [
      { name: "title", kind: "string", required: true, max: 180 },
      { name: "slug", kind: "slug", required: true },
      { name: "excerpt", kind: "text" },
      { name: "content", kind: "text" },
      { name: "coverImageUrl", kind: "asset" },
      { name: "tags", kind: "list" },
      { name: "category", kind: "string", max: 60 },
      { name: "readingTime", kind: "string", max: 40 },
      { name: "isPublished", kind: "boolean" },
      { name: "publishedAt", kind: "date" },
      seoFields,
    ],
  },
  {
    key: "experience",
    label: "Experience",
    model: ExperienceModel,
    titleField: "role",
    sort: { order: 1 },
    search: ["organization", "role"],
    fields: [
      { name: "organization", kind: "string", required: true },
      { name: "role", kind: "string", required: true },
      { name: "employmentType", kind: "string", max: 40 },
      { name: "location", kind: "string", max: 120 },
      { name: "startDate", kind: "string", required: true, max: 40 },
      { name: "endDate", kind: "string", max: 40 },
      { name: "isCurrent", kind: "boolean" },
      {
        name: "status",
        kind: "enum",
        options: ["current", "upcoming", "ongoing", "completed"],
      },
      { name: "description", kind: "text" },
      { name: "responsibilities", kind: "list" },
      { name: "technologies", kind: "list" },
      ...ordered,
    ],
  },
  {
    key: "education",
    label: "Education",
    model: EducationModel,
    titleField: "degree",
    sort: { order: 1 },
    search: ["degree", "institution"],
    fields: [
      { name: "degree", kind: "string", required: true },
      { name: "institution", kind: "string", required: true },
      { name: "field", kind: "string", max: 120 },
      { name: "period", kind: "string", max: 60 },
      { name: "description", kind: "text" },
      { name: "highlights", kind: "list" },
      { name: "icon", kind: "string", max: 60 },
      ...ordered,
    ],
  },
  {
    key: "certifications",
    label: "Certifications",
    model: CertificationModel,
    titleField: "title",
    sort: { order: 1 },
    search: ["title", "issuer"],
    fields: [
      { name: "title", kind: "string", required: true },
      { name: "issuer", kind: "string", max: 160 },
      { name: "year", kind: "string", max: 10 },
      { name: "credentialUrl", kind: "url" },
      { name: "icon", kind: "string", max: 60 },
      { name: "accentColor", kind: "string", max: 30 },
      ...ordered,
    ],
  },
  {
    key: "skills",
    label: "Skills",
    model: SkillModel,
    titleField: "name",
    sort: { category: 1, order: 1 },
    search: ["name", "category"],
    fields: [
      { name: "name", kind: "string", required: true, max: 80 },
      { name: "category", kind: "string", required: true, max: 60 },
      { name: "icon", kind: "string", max: 60 },
      { name: "brandColor", kind: "string", max: 30 },
      {
        name: "proficiency",
        kind: "enum",
        options: ["learning", "familiar", "advanced", "expert"],
      },
      ...ordered,
    ],
  },
  {
    key: "services",
    label: "Services",
    model: ServiceModel,
    titleField: "title",
    sort: { order: 1 },
    search: ["title"],
    fields: [
      { name: "title", kind: "string", required: true },
      { name: "description", kind: "text", required: true },
      { name: "icon", kind: "string", max: 60 },
      ...ordered,
    ],
  },
  {
    key: "testimonials",
    label: "Testimonials",
    model: TestimonialModel,
    titleField: "name",
    sort: { order: 1 },
    search: ["name", "role"],
    fields: [
      { name: "name", kind: "string", required: true },
      { name: "role", kind: "string", max: 160 },
      { name: "message", kind: "text", required: true },
      { name: "rating", kind: "number" },
      { name: "avatarUrl", kind: "asset" },
      ...ordered,
    ],
  },
  {
    key: "statistics",
    label: "Statistics",
    model: StatisticModel,
    titleField: "label",
    sort: { order: 1 },
    search: ["label", "value"],
    fields: [
      { name: "value", kind: "string", required: true, max: 20 },
      { name: "label", kind: "string", required: true },
      { name: "description", kind: "string", max: 200 },
      { name: "icon", kind: "string", max: 60 },
      ...ordered,
    ],
  },
  {
    key: "navigation",
    label: "Navigation",
    model: NavigationModel,
    titleField: "label",
    sort: { order: 1 },
    search: ["label", "href"],
    fields: [
      { name: "label", kind: "string", required: true, max: 40 },
      { name: "href", kind: "string", required: true, max: 200 },
      // Lucide icon name rendered before the label in the header pill.
      { name: "icon", kind: "string", max: 40 },
      // Shown in the mobile bottom dock; the rest collapse into "More".
      { name: "isPrimary", kind: "boolean" },
      // Opens external links in a new tab when enabled.
      { name: "opensInNewTab", kind: "boolean" },
      ...ordered,
    ],
  },
  {
    key: "sections",
    label: "Sections",
    model: SectionModel,
    titleField: "key",
    sort: { order: 1 },
    search: ["key", "label"],
    fields: [
      { name: "key", kind: "slug", required: true },
      { name: "label", kind: "string", max: 80 },
      { name: "heading", kind: "string", max: 160 },
      { name: "description", kind: "text" },
      // Free-form lines some sections render as a list (e.g. the goals card).
      { name: "items", kind: "list" },
      { name: "order", kind: "number" },
      { name: "isVisible", kind: "boolean" },
    ],
  },
  {
    key: "hero",
    label: "Hero section",
    model: HeroModel,
    singleton: true,
    titleField: "name",
    sort: { order: 1 },
    search: ["name", "role"],
    fields: [
      { name: "greeting", kind: "string", max: 60 },
      { name: "name", kind: "string", required: true, max: 120 },
      { name: "highlightedName", kind: "string", max: 120 },
      { name: "role", kind: "string", required: true, max: 160 },
      { name: "description", kind: "text", required: true },
      {
        name: "availability",
        kind: "object",
        children: [
          { name: "label", kind: "string" },
          { name: "isAvailable", kind: "boolean" },
        ],
      },
      linkFields("primaryCta"),
      linkFields("secondaryCta"),
      {
        name: "rotator",
        kind: "object",
        children: [
          { name: "prefix", kind: "string" },
          { name: "lines", kind: "list" },
        ],
      },
      { name: "portraitUrl", kind: "asset" },
      { name: "tagline", kind: "string", max: 80 },
      ...ordered,
    ],
  },
  {
    key: "about",
    label: "About section",
    model: AboutModel,
    singleton: true,
    titleField: "heading",
    sort: { order: 1 },
    search: ["heading", "label"],
    fields: [
      { name: "label", kind: "string", max: 80 },
      { name: "heading", kind: "string", max: 160 },
      { name: "paragraphs", kind: "list" },
      { name: "portraitUrl", kind: "asset" },
      {
        name: "codeCard",
        kind: "object",
        children: [
          { name: "name", kind: "string" },
          { name: "role", kind: "string" },
          { name: "location", kind: "string" },
          { name: "education", kind: "string" },
          { name: "experience", kind: "string" },
          { name: "passion", kind: "list" },
        ],
      },
      {
        name: "highlights",
        kind: "objectList",
        children: [
          { name: "icon", kind: "string" },
          { name: "label", kind: "string" },
          { name: "value", kind: "string" },
        ],
      },
      { name: "signature", kind: "string", max: 160 },
      ...ordered,
    ],
  },
  {
    key: "settings",
    label: "Site settings",
    model: SiteSettingsModel,
    singleton: true,
    titleField: "siteName",
    sort: { order: 1 },
    search: ["siteName", "metaTitle"],
    fields: [
      { name: "siteName", kind: "string", max: 120 },
      { name: "siteUrl", kind: "url" },
      { name: "metaTitle", kind: "string", max: 120 },
      { name: "metaDescription", kind: "text" },
      { name: "keywords", kind: "list" },
      { name: "ogImageUrl", kind: "asset" },
      {
        name: "branding",
        kind: "object",
        children: [
          { name: "navLogoLight", kind: "asset" },
          { name: "navLogoDark", kind: "asset" },
          { name: "footerLogoLight", kind: "asset" },
          { name: "footerLogoDark", kind: "asset" },
          { name: "faviconUrl", kind: "asset" },
          { name: "logoAlt", kind: "string", max: 120 },
          { name: "mark", kind: "string", max: 4 },
          { name: "wordmark", kind: "string", max: 40 },
        ],
      },
      {
        // Keys from portfolio/lib/fonts.ts; empty means "use the built-in default".
        name: "typography",
        kind: "object",
        children: [
          { name: "sans", kind: "string", max: 40 },
          { name: "display", kind: "string", max: 40 },
          { name: "mono", kind: "string", max: 40 },
        ],
      },
      {
        // Global theme: the site's default accent, animated background engine,
        // and optional palette overrides. Empty values keep the built-in design.
        name: "theme",
        kind: "object",
        children: [
          { name: "accentId", kind: "string", max: 40 },
          { name: "backgroundEffect", kind: "string", max: 12 },
          {
            name: "palette",
            kind: "object",
            children: [
              { name: "primary", kind: "string", max: 30 },
              { name: "secondary", kind: "string", max: 30 },
              { name: "background", kind: "string", max: 30 },
              { name: "text", kind: "string", max: 30 },
            ],
          },
        ],
      },
      {
        name: "contact",
        kind: "object",
        children: [
          { name: "email", kind: "string" },
          { name: "phone", kind: "string" },
          { name: "location", kind: "string" },
          { name: "availability", kind: "string" },
          { name: "mapLat", kind: "string", max: 30 },
          { name: "mapLng", kind: "string", max: 30 },
          { name: "mapZoom", kind: "number" },
          { name: "mapEmbedUrl", kind: "url" },
        ],
      },
      {
        name: "socialLinks",
        kind: "objectList",
        children: [
          { name: "platform", kind: "string" },
          { name: "url", kind: "string" },
          { name: "icon", kind: "string" },
        ],
      },
      {
        // Footer copy. Empty values fall back to the built-in defaults.
        name: "footer",
        kind: "object",
        children: [
          { name: "tagline", kind: "string", max: 80 },
          { name: "description", kind: "text" },
          { name: "navigationHeading", kind: "string", max: 40 },
          { name: "elsewhereHeading", kind: "string", max: 40 },
          { name: "resumeLabel", kind: "string", max: 40 },
          { name: "ctaLabel", kind: "string", max: 40 },
          { name: "copyright", kind: "string", max: 160 },
          { name: "builtWith", kind: "string", max: 40 },
          { name: "stack", kind: "list" },
        ],
      },
      { name: "resumeUrl", kind: "asset" },
    ],
  },
];

export const ENTITY_MAP = new Map(ENTITIES.map((entity) => [entity.key, entity]));
export const ENTITY_KEYS = ENTITIES.map((entity) => entity.key);
export const ENTITY_SUMMARY = ENTITIES.map((entity) => ({
  key: entity.key,
  label: entity.label,
  singleton: Boolean(entity.singleton),
  fields: entity.fields,
  titleField: entity.titleField,
}));

export function getEntity(key: string): EntityDef | undefined {
  return ENTITY_MAP.get(key);
}

// ─── Validation ──────────────────────────────────────────────────────────────

/** Absolute http(s) URL only — blocks javascript:, data: and friends. */
function isHttpUrl(value: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Local asset path (e.g. /project-images/showcase/Sparq.png, stays valid if
 * the domain/subdomain changes) or an absolute http(s) URL.
 */
function isAssetPath(value: string): boolean {
  if (!value) return true;
  if (value.startsWith("/") && !value.startsWith("//")) {
    return !/[\s<>"]/.test(value);
  }
  return isHttpUrl(value);
}

function buildFieldSchema(field: FieldDef): z.ZodTypeAny {
  switch (field.kind) {
    case "slug":
      return z
        .string()
        .trim()
        .max(120)
        .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and dashes");
    case "url":
      return z
        .string()
        .trim()
        .max(800)
        .refine(isHttpUrl, "Use a valid http(s) URL");
    case "asset":
      return z
        .string()
        .trim()
        .max(800)
        .refine(isAssetPath, "Use a local asset path (/project-images/...) or an http(s) URL");
    case "assetList":
      return z
        .array(
          z
            .string()
            .trim()
            .max(800)
            .refine(isAssetPath, "Use a local asset path (/project-images/...) or an http(s) URL"),
        )
        .max(40);
    case "categories":
      // Names are validated against the Category collection in the
      // service layer (dashboard-managed list), not a hardcoded enum.
      return z
        .array(z.string().trim().min(1).max(60))
        .max(3, "Pick at most 3 categories");
    case "list":
      return z.array(z.string().trim().max(800)).max(40);
    case "boolean":
      return z.boolean();
    case "number":
      // A cleared numeric input removes the value instead of failing coercion.
      return z.preprocess(
        (value) => (value === "" || value === null ? undefined : value),
        z.coerce.number().min(-99999).max(99999).optional(),
      );
    case "enum":
      return z.enum(field.options as unknown as [string, ...string[]]);
    case "date":
      // An empty date input must clear the value instead of failing coercion.
      return z.preprocess(
        (value) => (value === "" || value === null ? undefined : value),
        z.coerce.date().optional(),
      );
    case "object": {
      const shape: Record<string, z.ZodTypeAny> = {};
      for (const child of field.children ?? []) shape[child.name] = buildFieldSchema(child).optional();
      return z.object(shape);
    }
    case "objectList": {
      const shape: Record<string, z.ZodTypeAny> = {};
      for (const child of field.children ?? []) shape[child.name] = buildFieldSchema(child).optional();
      return z.array(z.object(shape)).max(25);
    }
    case "text":
      return z.string().trim().max(field.max ?? 20000);
    default:
      return z.string().trim().max(field.max ?? 2000);
  }
}

function buildSchema(entity: EntityDef, mode: "create" | "update") {
  const shape: Record<string, z.ZodTypeAny> = {};
  for (const field of entity.fields) {
    const base = buildFieldSchema(field);
    shape[field.name] =
      mode === "create" && field.required ? base : base.optional();
  }
  // Ignore unknown keys instead of rejecting them: the dashboard may send
  // read-only view state along with the payload.
  return z.object(shape);
}

export function createSchemaFor(entity: EntityDef) {
  return buildSchema(entity, "create");
}

export function updateSchemaFor(entity: EntityDef) {
  return buildSchema(entity, "update");
}

// ─── Write protection ────────────────────────────────────────────────────────

/** Keeps only registry fields, recursively. Nothing else can reach the model. */
export function pickFields(
  fields: readonly FieldDef[],
  input: Record<string, unknown>,
): Record<string, unknown> {
  const output: Record<string, unknown> = {};

  for (const field of fields) {
    if (!(field.name in input)) continue;
    const value = input[field.name];
    if (value === undefined) continue;

    if (field.kind === "object" && field.children) {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        const nested = pickFields(field.children, value as Record<string, unknown>);
        if (Object.keys(nested).length > 0) output[field.name] = nested;
      }
      continue;
    }

    if (field.kind === "objectList" && field.children) {
      if (Array.isArray(value)) {
        output[field.name] = value.map((row) =>
          pickFields(field.children!, (row ?? {}) as Record<string, unknown>),
        );
      }
      continue;
    }

    output[field.name] = value;
  }

  return output;
}
