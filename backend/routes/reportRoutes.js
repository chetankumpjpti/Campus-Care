import express from "express";

import { getDashboardStats } from "../controllers/reportController.js";

import {
  protect,
  authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin Dashboard Statistics
router.get(
  "/dashboard",
  protect,
  authorizeRoles("admin"),
  getDashboardStats
);

export default router;