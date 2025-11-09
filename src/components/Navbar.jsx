

import { NavLink } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function Navbar({ onLogout }) {
  
  const token = localStorage.getItem("access_token");
  let isAdmin = false;

  if (token) {
    try {
      const user = jwtDecode(token);
      isAdmin = user.role === "Admin";
    } catch (err) {
      console.error("Token invalid:", err);
    }
  }

  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <div className="flex gap-6 items-center">
        <h1 className="text-xl font-semibold text-gray-700">CMS Products</h1>

        
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive
              ? "text-gray-900 border-b-2 border-blue-500 pb-1"
              : "text-gray-600 hover:text-black hover:border-b-2 hover:border-gray-400 pb-1"
          }
        >
          Home
        </NavLink>

       
        <NavLink
          to="/add"
          className={({ isActive }) =>
            isActive
              ? "text-gray-900 border-b-2 border-blue-500 pb-1"
              : "text-gray-600 hover:text-black hover:border-b-2 hover:border-gray-400 pb-1"
          }
        >
          Add Product
        </NavLink>

        
        {isAdmin && (
          <NavLink
            to="/add-staff"
            className={({ isActive }) =>
              isActive
                ? "text-gray-900 border-b-2 border-blue-500 pb-1"
                : "text-gray-600 hover:text-black hover:border-b-2 hover:border-gray-400 pb-1"
            }
          >
            Create Staff
          </NavLink>
        )}
      </div>

      <button
        onClick={onLogout}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
      >
        Logout
      </button>
    </nav>
  );
}
