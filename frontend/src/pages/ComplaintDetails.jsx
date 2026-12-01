
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const ComplaintDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const dashboardPath =
    user?.role === "admin"
      ? "/admin/dashboard"
      : "/student/dashboard";

  const [complaint, setComplaint] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [complaintResponse, historyResponse] = await Promise.all([
          API.get(`/complaints/${id}`),
          API.get(`/complaints/${id}/history`)
        ]);

        setComplaint(complaintResponse.data.complaint);
        setHistory(
          historyResponse.data.history ||
          historyResponse.data.statusHistory ||
          []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load complaint details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "In Progress":
        return "bg-blue-100 text-blue-700";
      case "Resolved":
        return "bg-green-100 text-green-700";
      case "Rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return <p className="p-10 text-center">Loading...</p>;
  }

  if (error || !complaint) {
    return (
      <div className="p-10 text-center">
        <p className="text-red-600">
          {error || "Complaint not found."}
        </p>

        <Link
          to={dashboardPath}
          className="mt-4 inline-block text-blue-600"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-4xl">

        <Link
          to={dashboardPath}
          className="mb-6 inline-block text-blue-600 hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-2xl font-bold text-gray-800">
              Complaint Details
            </h1>

            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(
                complaint.status
              )}`}
            >
              {complaint.status}
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm text-gray-500">Title</p>
              <h2 className="text-lg font-semibold">
                {complaint.title}
              </h2>
            </div>

            <div>
              <p className="text-sm text-gray-500">Description</p>
              <p className="text-gray-700">
                {complaint.description}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500">Category</p>
                <p className="font-medium">
                  {complaint.category?.name || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Priority</p>
                <p className="font-medium">
                  {complaint.priority}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium">
                  {complaint.location}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Submitted On</p>
                <p className="font-medium">
                  {new Date(complaint.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            {complaint.resolutionRemarks && (
              <div>
                <p className="text-sm text-gray-500">Admin Remarks</p>
                <p className="rounded-lg bg-gray-50 p-4 text-gray-700">
                  {complaint.resolutionRemarks}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-gray-800">
            Status History
          </h2>

          {history.length === 0 ? (
            <p className="text-gray-500">
              No status updates available yet.
            </p>
          ) : (
            <div className="space-y-5">
              {history.map((item) => (
                <div
                  key={item._id}
                  className="border-l-2 border-blue-500 pl-5"
                >
                  <p className="font-semibold text-gray-800">
                    {item.previousStatus} → {item.newStatus}
                  </p>

                  {item.remarks && (
                    <p className="mt-1 text-sm text-gray-600">
                      Remarks: {item.remarks}
                    </p>
                  )}

                  <p className="mt-1 text-xs text-gray-400">
                    Updated by: {item.updatedBy?.name || "Admin"} |{" "}
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ComplaintDetails;
