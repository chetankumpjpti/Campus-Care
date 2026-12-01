
import express from "express";

import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} from "../controllers/categoryController.js";

import {
  protect,
  authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public: Get all categories
router.get("/", getAllCategories);

// Public: Get single category
router.get("/:id", getCategoryById);

// Admin only: Create category
router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  createCategory
);

// Admin only: Update category
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  updateCategory
);

// Admin only: Delete category
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteCategory
);

export default router;
