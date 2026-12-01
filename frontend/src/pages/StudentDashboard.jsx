import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const StudentDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchComplaints = async () => {
    try {
      const response = await API.get("/complaints/my");
      setComplaints(response.data.complaints || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load complaints.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const totalComplaints = complaints.length;
  const pendingComplaints = complaints.filter(
    (item) => item.status === "Pending",
  ).length;
  const inProgressComplaints = complaints.filter(
    (item) => item.status === "In Progress",
  ).length;
  const resolvedComplaints = complaints.filter(
    (item) => item.status === "Resolved",
  ).length;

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

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Student Dashboard
            </h1>
            <p className="mt-2 text-gray-500">
              Manage and track your campus complaints.
            </p>
          </div>

          <Link
            to="/student/submit-complaint"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            + Submit Complaint
          </Link>
        </div>

        {/* Statistics Cards */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Complaints</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-800">
              {totalComplaints}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Pending</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {pendingComplaints}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">In Progress</p>
            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {inProgressComplaints}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Resolved</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {resolvedComplaints}
            </h2>
          </div>
        </div>

        {/* My Complaints */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-gray-800">
            My Complaints
          </h2>

          {loading ? (
            <p className="py-8 text-center text-gray-500">
              Loading complaints...
            </p>
          ) : error ? (
            <p className="py-8 text-center text-red-600">{error}</p>
          ) : complaints.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-gray-500">
                You haven't submitted any complaints yet.
              </p>
              <Link
                to="/student/submit-complaint"
                className="mt-4 inline-block font-semibold text-blue-600 hover:underline"
              >
                Submit your first complaint
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b text-sm text-gray-500">
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Date</th>
                  </tr>
                </thead>

                <tbody>
                  {complaints.map((complaint) => (
                    <tr
                      key={complaint._id}
                      className="border-b last:border-0 hover:bg-gray-50"
                    >
                      <td className="px-4 py-4">
                        <Link
                          to={`/student/complaint/${complaint._id}`}
                          className="font-medium text-blue-600 hover:underline"
                        >
                          {complaint.title}
                        </Link>
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {complaint.category?.name || "N/A"}
                      </td>

                      <td className="px-4 py-4 text-gray-600">
                        {complaint.priority}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            complaint.status,
                          )}`}
                        >
                          {complaint.status}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-sm text-gray-500">
                        {new Date(complaint.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
