import { useState } from "react";
import axios from "axios";
import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";
import { useNavigate } from "react-router-dom";

export default function AddStaffPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "Staff",
    phoneNumber: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "https://api.p2.gc01aio.foxhub.space/apis/auth/add-user",
        form,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );
      Toastify({
        text: "✅ Staff berhasil ditambahkan!",
        style: { background: "#22c55e" },
      }).showToast();
      navigate("/");
    } catch (error) {
      console.error(error);
      Toastify({
        text: "❌ Gagal menambahkan staff",
        style: { background: "#ef4444" },
      }).showToast();
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">👤 Create New Staff</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow-md border">
        <div>
          <label className="block font-semibold">Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 w-full"
            required
          />
        </div>

        <div>
          <label className="block font-semibold">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 w-full"
            required
          />
        </div>

        <div>
          <label className="block font-semibold">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 w-full"
            required
          />
        </div>

        <div>
          <label className="block font-semibold">Phone Number</label>
          <input
            type="text"
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 w-full"
          />
        </div>

        <div>
          <label className="block font-semibold">Address</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            className="border rounded-lg px-3 py-2 w-full"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded-lg mt-4"
        >
          Create Staff
        </button>
      </form>
    </div>
  );
}
