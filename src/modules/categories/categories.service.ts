import { Types } from "mongoose";
import { ApiError } from "../../utils/apiError";
import { CategoryModel } from "./categories.model";
import { ProjectModel } from "../projects/projects.model";
import {
  DEFAULT_CATEGORIES,
  cleanCategories,
  resolveCategories,
  slugifyCategory,
} from "../projects/categories";

export interface CategoryInput {
  name?: unknown;
  slug?: unknown;
  order?: unknown;
  description?: unknown;
}

function assertObjectId(id: string) {
  if (!Types.ObjectId.isValid(id)) throw ApiError.badRequest("Invalid identifier");
}

/**
 * Seed the 7 main categories the first time the collection is touched, so
 * the live DB gets them without re-running the full content seed.
 */
export async function ensureCategoriesSeeded() {
  const count = await CategoryModel.countDocuments();
  if (count === 0) {
    await CategoryModel.insertMany(DEFAULT_CATEGORIES, { ordered: false }).catch(() => {
      // A concurrent first request may have seeded already; unique indexes win.
    });
  }
}

/** Category names in dashboard order — the allowed list for projects. */
export async function getCategoryNames(): Promise<string[]> {
  await ensureCategoriesSeeded();
  const rows = await CategoryModel.find({}).sort({ order: 1, name: 1 }).select("name").lean();
  return rows.map((r) => r.name);
}

/** How many projects use each category name (stored or slug-fallback). */
async function projectCounts(allowedNames: string[]): Promise<Map<string, number>> {
  const projects = await ProjectModel.find({})
    .select("slug category categories")
    .lean();
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const name of resolveCategories(project, allowedNames)) {
      counts.set(name, (counts.get(name) ?? 0) + 1);
    }
  }
  return counts;
}

export async function listCategories() {
  await ensureCategoriesSeeded();
  const rows = await CategoryModel.find({}).sort({ order: 1, name: 1 }).lean();
  const counts = await projectCounts(rows.map((r) => r.name));
  return rows.map((row) => ({ ...row, projectCount: counts.get(row.name) ?? 0 }));
}

function cleanInput(input: CategoryInput, partial: boolean) {
  const data: { name?: string; slug?: string; order?: number; description?: string } = {};

  if (input.name !== undefined || !partial) {
    const name = typeof input.name === "string" ? input.name.trim() : "";
    if (!name) throw ApiError.badRequest("Category name is required");
    if (name.length > 60) throw ApiError.badRequest("Category name is too long (max 60)");
    data.name = name;
  }
  if (input.slug !== undefined && typeof input.slug === "string" && input.slug.trim()) {
    data.slug = slugifyCategory(input.slug);
    if (!data.slug) throw ApiError.badRequest("Category slug is invalid");
  }
  if (input.order !== undefined) {
    const order = Number(input.order);
    if (!Number.isFinite(order)) throw ApiError.badRequest("Order must be a number");
    data.order = order;
  }
  if (input.description !== undefined) {
    data.description = typeof input.description === "string" ? input.description.trim().slice(0, 300) : "";
  }
  return data;
}

async function assertUnique(name?: string, slug?: string, excludeId?: string) {
  const filter: Record<string, unknown>[] = [];
  if (name) filter.push({ name });
  if (slug) filter.push({ slug });
  if (filter.length === 0) return;
  const existing = await CategoryModel.findOne({
    $or: filter,
    ...(excludeId ? { _id: { $ne: excludeId } } : {}),
  }).lean();
  if (existing) {
    throw ApiError.conflict(
      existing.name === name
        ? `Category "${name}" already exists`
        : `Category slug "${slug}" already exists`,
    );
  }
}

export async function createCategory(input: CategoryInput) {
  await ensureCategoriesSeeded();
  const data = cleanInput(input, false);
  const slug = data.slug ?? slugifyCategory(data.name!);
  if (!slug) throw ApiError.badRequest("Category name must contain letters or numbers");
  await assertUnique(data.name, slug);

  if (data.order === undefined) {
    const last = await CategoryModel.findOne({}).sort({ order: -1 }).select("order").lean();
    data.order = (last?.order ?? 0) + 1;
  }

  const created = await CategoryModel.create({ ...data, slug });
  return { ...created.toObject(), projectCount: 0 };
}

export async function updateCategory(id: string, input: CategoryInput) {
  assertObjectId(id);
  await ensureCategoriesSeeded();
  const existing = await CategoryModel.findById(id).lean();
  if (!existing) throw ApiError.notFound("Category not found");

  const data = cleanInput(input, true);
  if (Object.keys(data).length === 0) throw ApiError.badRequest("No valid fields to update");

  // Renaming regenerates the slug unless one was given explicitly.
  if (data.name && data.name !== existing.name && data.slug === undefined) {
    data.slug = slugifyCategory(data.name);
  }
  await assertUnique(data.name, data.slug, id);

  const updated = await CategoryModel.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true, runValidators: true },
  ).lean();
  if (!updated) throw ApiError.notFound("Category not found");

  // Projects store names: a rename rewrites every project using the old name.
  if (data.name && data.name !== existing.name) {
    await ProjectModel.updateMany(
      { categories: existing.name },
      { $set: { "categories.$[el]": data.name } },
      { arrayFilters: [{ el: existing.name }] },
    );
    await ProjectModel.updateMany(
      { category: existing.name },
      { $set: { category: data.name } },
    );
  }

  const names = await getCategoryNames();
  const counts = await projectCounts(names);
  return { ...updated, projectCount: counts.get(updated.name) ?? 0 };
}

export async function deleteCategory(id: string) {
  assertObjectId(id);
  await ensureCategoriesSeeded();
  const existing = await CategoryModel.findById(id).lean();
  if (!existing) throw ApiError.notFound("Category not found");

  const names = await getCategoryNames();
  const counts = await projectCounts(names);
  const inUse = counts.get(existing.name) ?? 0;
  if (inUse > 0) {
    throw ApiError.conflict(
      `Category "${existing.name}" is used by ${inUse} project${inUse === 1 ? "" : "s"}. ` +
        "Reassign those projects to another category first, then delete it.",
    );
  }

  await CategoryModel.findByIdAndDelete(id);
  return { id };
}

/**
 * Validate project categories against the DB list. Returns the cleaned
 * list in DB order; unknown names are an error, never silently dropped.
 */
export async function validateProjectCategories(values: unknown): Promise<string[]> {
  const names = await getCategoryNames();
  if (!Array.isArray(values)) return [];
  const unknown = values.filter(
    (v) => typeof v !== "string" || !names.includes(v),
  );
  if (unknown.length > 0) {
    throw ApiError.badRequest(
      `Unknown categor${unknown.length === 1 ? "y" : "ies"}: ${unknown.join(", ")}. ` +
        "Add it in Control Centre → Categories first.",
    );
  }
  if (values.length > 3) throw ApiError.badRequest("Pick at most 3 categories");
  return cleanCategories(values, names);
}
