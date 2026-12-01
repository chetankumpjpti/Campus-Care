
import mongoose from "mongoose";
import Complaint from "../models/Complaint.js";
import Category from "../models/Category.js";
import StatusHistory from "../models/StatusHistory.js";
import User from "../models/User.js";

// CREATE COMPLAINT
export const createComplaint = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      location,
      priority
    } = req.body;

    if (!title || !description || !category || !location) {
      return res.status(400).json({
        success: false,
        message: "Title, description, category and location are required"
      });
    }

    if (!mongoose.isValidObjectId(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid category ID"
      });
    }

    const existingCategory = await Category.findOne({
      _id: category,
      isActive: true
    });

    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found or inactive"
      });
    }

    const complaint = await Complaint.create({
      title,
      description,
      category,
      location,
      priority: priority || "Medium",
      submittedBy: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: "Complaint submitted successfully",
      complaint
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to submit complaint",
      error: error.message
    });
  }
};

// GET MY COMPLAINTS
export const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      submittedBy: req.user._id
    })
      .populate("category", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch your complaints",
      error: error.message
    });
  }
};

// GET ALL COMPLAINTS (ADMIN)
export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("category", "name")
      .populate("submittedBy", "name email department")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: complaints.length,
      complaints
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch complaints",
      error: error.message
    });
  }
};

// GET SINGLE COMPLAINT
export const getComplaintById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid complaint ID"
      });
    }

    const complaint = await Complaint.findById(req.params.id)
      .populate("category", "name")
      .populate("submittedBy", "name email department")
      .populate("assignedTo", "name email");

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    const isOwner =
      complaint.submittedBy._id.equals(req.user._id);

    const isAdmin = req.user.role === "admin";
    const isAssignedStaff =
      req.user.role === "staff" &&
      complaint.assignedTo &&
      complaint.assignedTo._id.equals(req.user._id);

    if (!isOwner && !isAdmin && !isAssignedStaff) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    return res.status(200).json({
      success: true,
      complaint
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch complaint",
      error: error.message
    });
  }
};



// UPDATE COMPLAINT STATUS (ADMIN)
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const { id } = req.params;

    const validStatuses = [
      "Pending",
      "In Progress",
      "Resolved",
      "Rejected"
    ];

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid complaint ID"
      });
    }

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid complaint status"
      });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    const previousStatus = complaint.status;

    complaint.status = status;
    complaint.resolutionRemarks = remarks || "";

    if (status === "Resolved") {
      complaint.resolvedAt = new Date();
    } else {
      complaint.resolvedAt = null;
    }

    await complaint.save();

    await StatusHistory.create({
      complaintId: complaint._id,
      previousStatus,
      newStatus: status,
      remarks: remarks || "",
      updatedBy: req.user._id
    });

    return res.status(200).json({
      success: true,
      message: "Complaint status updated successfully",
      complaint
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update complaint status",
      error: error.message
    });
  }
};


 // ASSIGN COMPLAINT TO STAFF (ADMIN)
export const assignComplaint = async (req, res) => {
  try {
    const { staffId } = req.body;
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid complaint ID"
      });
    }

    if (!mongoose.isValidObjectId(staffId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid staff ID"
      });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    const staff = await User.findOne({
      _id: staffId,
      role: "staff",
      isActive: true
    });

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Active staff member not found"
      });
    }

    complaint.assignedTo = staff._id;

    await complaint.save();

    return res.status(200).json({
      success: true,
      message: "Complaint assigned successfully",
      complaint
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to assign complaint",
      error: error.message
    });
  }
};

// GET COMPLAINT STATUS HISTORY
export const getComplaintStatusHistory = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid complaint ID"
      });
    }

    const complaint = await Complaint.findById(id);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found"
      });
    }

    const isOwner =
      complaint.submittedBy.toString() === req.user._id.toString();

    const isAdmin = req.user.role === "admin";

    const isAssignedStaff =
      complaint.assignedTo?.toString() === req.user._id.toString();

    if (!isOwner && !isAdmin && !isAssignedStaff) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    const history = await StatusHistory.find({
      complaintId: id
    })
      .populate("updatedBy", "name email role")
      .sort({ createdAt: 1 });

    return res.status(200).json({
      success: true,
      count: history.length,
      history
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch complaint status history",
      error: error.message
    });
  }
};