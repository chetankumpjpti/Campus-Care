
import express from "express";

import {
  createComplaint,
  getMyComplaints,
  getAllComplaints,
  getComplaintById,
  updateComplaintStatus,
  assignComplaint,
  getComplaintStatusHistory
} from "../controllers/complaintController.js";

import {
  protect,
  authorizeRoles
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Student: Submit complaint
router.post(
  "/",
  protect,
  authorizeRoles("student"),
  createComplaint
);

// Admin: Update complaint status
router.put(
  "/:id/status",
  protect,
  authorizeRoles("admin"),
  updateComplaintStatus
);

// Admin: Assign complaint to staff
router.put(
  "/:id/assign",
  protect,
  authorizeRoles("admin"),
  assignComplaint
);

// Student: Get own complaints
router.get(
  "/my",
  protect,
  authorizeRoles("student"),
  getMyComplaints
);

// Admin: Get all complaints
router.get(
  "/",
  protect,
  authorizeRoles("admin"),
  getAllComplaints
);

// Student / Admin / Assigned Staff: Get single complaint
router.get(
  "/:id",
  protect,
  getComplaintById
);

// Get Complaint Status History
router.get(
  "/:id/history",
  protect,
  getComplaintStatusHistory
);


export default router;

