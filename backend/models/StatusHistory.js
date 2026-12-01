
import mongoose from "mongoose";

const statusHistorySchema = new mongoose.Schema(
  {
    complaintId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Complaint",
      required: true
    },

    previousStatus: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved", "Rejected"],
      required: true
    },

    newStatus: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved", "Rejected"],
      required: true
    },

    remarks: {
      type: String,
      trim: true,
      default: ""
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

const StatusHistory = mongoose.model(
  "StatusHistory",
  statusHistorySchema
);

export default StatusHistory;
