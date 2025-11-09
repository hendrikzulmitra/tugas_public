import { useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import baseUrl from "../constant/url";
import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";

export default function UploadImagePage() {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleUpload(e) {
    e.preventDefault();

    if (!file) {
      Toastify({
        text: "Pilih file gambar terlebih dahulu!",
        duration: 2000,
        gravity: "top",
        position: "center",
        backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
      }).showToast();
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("file", file);

      const token = localStorage.getItem("access_token");
      await axios.patch(`${baseUrl}/apis/products/products/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      Toastify({
        text: "✅ Gambar berhasil di-upload!",
        duration: 2000,
        gravity: "top",
        position: "center",
        backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
      }).showToast();

      navigate("/"); 
    } catch (err) {
      console.error("❌ Upload error:", err);
      Toastify({
        text: "Gagal upload gambar!",
        duration: 2000,
        gravity: "top",
        position: "center",
        backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
      }).showToast();
    

  toast.error("❌ Gagal upload gambar, periksa token atau server!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-8 rounded-2xl shadow-md border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
        Upload Product Image
      </h2>

      <form onSubmit={handleUpload} className="flex flex-col gap-5">
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Pilih Gambar
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full border border-gray-300 rounded-lg p-2"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg text-white font-semibold transition-all shadow-[2px_2px_0px_rgba(0,0,0,1)] ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Uploading..." : "Upload Image"}
        </button>
      </form>

      <button
        onClick={() => navigate("/")}
        className="w-full mt-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg font-medium"
      >
        ← Kembali ke Home
      </button>
    </div>
  );
}
