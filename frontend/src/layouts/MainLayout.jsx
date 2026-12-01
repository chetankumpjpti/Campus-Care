
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Common Navbar */}
      <Navbar />

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="mt-10 bg-gray-900 px-6 py-5 text-center text-sm text-gray-400">
        © 2026 Campus Care. All Rights Reserved.
      </footer>

    </div>
  );
};

export default MainLayout;
