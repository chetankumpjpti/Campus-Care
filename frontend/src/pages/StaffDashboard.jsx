
const StaffDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold text-gray-800">
        Staff Dashboard
      </h1>

      <p className="mt-2 text-gray-500">
        Welcome to Campus Care Staff Panel.
      </p>

      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800">
          Welcome, Staff!
        </h2>

        <p className="mt-2 text-gray-600">
          Here you can view your assigned complaints and manage their progress.
        </p>
      </div>

    </div>
  );
};

export default StaffDashboard;
