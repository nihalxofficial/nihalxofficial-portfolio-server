import type { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory,
} from "./categories.service";

/** Public list: drives the showcase filter and the project picker. */
export async function listCategoriesPublic(_req: Request, res: Response) {
  const data = await listCategories();
  return sendResponse(res, 200, { message: "Categories loaded", data });
}

export async function listCategoriesAdmin(_req: Request, res: Response) {
  const data = await listCategories();
  return sendResponse(res, 200, { message: "Categories loaded", data });
}

export async function createCategoryAdmin(req: Request, res: Response) {
  const data = await createCategory(req.body ?? {});
  return sendResponse(res, 201, { message: "Category created", data });
}

export async function updateCategoryAdmin(req: Request, res: Response) {
  const data = await updateCategory(String(req.params.id ?? ""), req.body ?? {});
  return sendResponse(res, 200, { message: "Category updated", data });
}

export async function deleteCategoryAdmin(req: Request, res: Response) {
  const data = await deleteCategory(String(req.params.id ?? ""));
  return sendResponse(res, 200, { message: "Category deleted", data });
}
