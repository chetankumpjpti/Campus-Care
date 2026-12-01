
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">

      <Link to="/" className="text-2xl font-bold text-blue-600">
        Campus Care
      </Link>

      <div className="flex items-center gap-4">

        {isAuthenticated ? (
          <>
            <div className="text-right">
              <p className="font-semibold text-gray-800">
                {user?.name}
              </p>
              <p className="text-sm capitalize text-gray-500">
                {user?.role}
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="rounded-lg bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-700 hover:text-blue-600">
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Register
            </Link>
          </>
        )}

      </div>
    </nav>
  );
};

export default Navbar;
