import Complaint from "../models/Complaint.js";

// GET ADMIN DASHBOARD STATISTICS
export const getDashboardStats = async (req, res) => {
  try {
    // Total Complaints
    const totalComplaints = await Complaint.countDocuments();

    // Status Wise Counts
    const pendingComplaints = await Complaint.countDocuments({
      status: "Pending"
    });

    const inProgressComplaints = await Complaint.countDocuments({
      status: "In Progress"
    });

    const resolvedComplaints = await Complaint.countDocuments({
      status: "Resolved"
    });

    const rejectedComplaints = await Complaint.countDocuments({
      status: "Rejected"
    });

    // Priority Wise Counts
    const priorityStats = await Complaint.aggregate([
      {
        $group: {
          _id: "$priority",
          count: { $sum: 1 }
        }
      }
    ]);

    // Recent Complaints
    const recentComplaints = await Complaint.find()
      .populate("category", "name")
      .populate("submittedBy", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      dashboard: {
        totalComplaints,
        pendingComplaints,
        inProgressComplaints,
        resolvedComplaints,
        rejectedComplaints,
        priorityStats,
        recentComplaints
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
      error: error.message
    });
  }
};