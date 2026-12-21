import { Router } from "express";
import { requireAuth } from "../../middlewares/auth.middleware";
import { requireRole } from "../../middlewares/role.middleware";
import {
  createCategoryAdmin,
  deleteCategoryAdmin,
  listCategoriesAdmin,
  listCategoriesPublic,
  updateCategoryAdmin,
} from "./categories.controller";

/** GET /api/v1/categories — public, ordered, with project counts. */
export const categoriesPublicRouter = Router();
categoriesPublicRouter.get("/", listCategoriesPublic);

/** /api/v1/admin/categories — admin CRUD for the dashboard page. */
export const categoriesAdminRouter = Router();
categoriesAdminRouter.use(requireAuth, requireRole("admin"));
categoriesAdminRouter.get("/", listCategoriesAdmin);
categoriesAdminRouter.post("/", createCategoryAdmin);
categoriesAdminRouter.patch("/:id", updateCategoryAdmin);
categoriesAdminRouter.delete("/:id", deleteCategoryAdmin);
