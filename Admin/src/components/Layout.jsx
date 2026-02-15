import { NavLink, Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";


function Layout({ children }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return null;
  }

  const decoded = jwtDecode(token);
  const role = decoded.role;

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-6 space-y-6">
        <h2 className="text-2xl font-bold">Apra Milk</h2>

        <nav className="flex flex-col space-y-4">
          {role === "admin" && (
            <>

                <NavLink to="/" className={({ isActive }) =>`block px-3 py-2 rounded transition ${isActive? "bg-blue-600 text-white": "hover:bg-gray-700 text-gray-300"}`}>
                    Dashboard
                </NavLink>
                <NavLink to="/products" className={({ isActive }) =>`block px-3 py-2 rounded transition ${isActive? "bg-blue-600 text-white": "hover:bg-gray-700 text-gray-300"}`}>
                    Products
                </NavLink>
                <NavLink to="/subscriptions" className={({ isActive }) =>`block px-3 py-2 rounded transition ${isActive? "bg-blue-600 text-white": "hover:bg-gray-700 text-gray-300"}`}>
                    Subscriptions
                </NavLink>
            </>
          )}

          <Link to="/deliveries" className="hover:text-yellow-400">
            Deliveries
          </Link>

          <button
            onClick={logout}
            className="text-left text-red-400 hover:text-red-600"
          >
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}

export default Layout;
