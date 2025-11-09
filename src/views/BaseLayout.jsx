
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar"; 
import { useEffect } from "react";
import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export default function BaseLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.access_token) {
      Toastify({
        text: "Please login first",
        duration: 3000,
        close: true,
        gravity: "bottom",
        position: "right",
        style: { background: "#F87171", color: "#000000" },
      }).showToast();
      navigate("/login");
    }
  }, [navigate]);

  function handleLogout() {
    localStorage.removeItem("access_token");
    Toastify({
      text: "Logged out successfully",
      duration: 3000,
      close: true,
      gravity: "bottom",
      position: "right",
      style: { background: "#34D399", color: "#000000" },
    }).showToast();
    navigate("/login");
  }

  return (
    <div>
      
      <Navbar onLogout={handleLogout} />

      
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
}
