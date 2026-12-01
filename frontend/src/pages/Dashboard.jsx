
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get("/reports/dashboard");
        setDashboard(response.data.dashboard);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <div className="p-8 text-center">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-600">{error}</div>;
  }

  const stats = [
    {
      title: "Total Complaints",
      value: dashboard.totalComplaints,
      color: "bg-blue-100 text-blue-700"
    },
    {
      title: "Pending",
      value: dashboard.pendingComplaints,
      color: "bg-yellow-100 text-yellow-700"
    },
    {
      title: "In Progress",
      value: dashboard.inProgressComplaints,
      color: "bg-purple-100 text-purple-700"
    },
    {
      title: "Resolved",
      value: dashboard.resolvedComplaints,
      color: "bg-green-100 text-green-700"
    },
    {
      title: "Rejected",
      value: dashboard.rejectedComplaints,
      color: "bg-red-100 text-red-700"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="mb-2 text-3xl font-bold text-gray-800">
        Admin Dashboard
      </h1>

      <p className="mb-8 text-gray-500">
        Welcome to Campus Care Admin Panel
      </p>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-white p-6 shadow-sm"
          >
            <p className="text-sm text-gray-500">
              {item.title}
            </p>

            <h2 className="mt-3 text-3xl font-bold text-gray-800">
              {item.value}
            </h2>

            <span
              className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${item.color}`}
            >
              Overview
            </span>
          </div>
        ))}

      </div>

      {/* Recent Complaints */}
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">

        <h2 className="mb-5 text-xl font-bold text-gray-800">
          Recent Complaints
        </h2>

        {dashboard.recentComplaints.length === 0 ? (
          <p className="text-gray-500">No complaints found.</p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead>
                <tr className="border-b text-sm text-gray-500">
                  <th className="p-3">Title</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Student</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {dashboard.recentComplaints.map((complaint) => (
                  <tr
                    key={complaint._id}
                    className="border-b text-sm last:border-0"
                  >
                    <td className="p-3">
                      <Link
                        to={`/admin/complaint/${complaint._id}`}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        {complaint.title}
                      </Link>
                    </td>

                    <td className="p-3 text-gray-600">
                      {complaint.category?.name || "N/A"}
                    </td>

                    <td className="p-3 text-gray-600">
                      {complaint.submittedBy?.name || "N/A"}
                    </td>

                    <td className="p-3">
                      {complaint.priority}
                    </td>

                    <td className="p-3">
                      {complaint.status}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        )}

      </div>

    </div>
  );
};

export default Dashboard;
