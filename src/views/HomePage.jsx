

import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Toastify from "toastify-js";
import "toastify-js/src/toastify.css";
import gifLoading from "../assets/Bean Eater@1x-1.0s-200px-200px.svg";
import { jwtDecode } from "jwt-decode";

export default function HomePage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const limit = 10;

  const token = localStorage.access_token;
  const user = token ? jwtDecode(token) : null;
  const isAdmin = user?.role === "Admin";
  const userId = user?.id;

 
  async function fetchProducts() {
    try {
      setLoading(true);
      const { data } = await axios.get(
        `https://api.p2.gc01aio.foxhub.space/apis/pub/products/products?limit=${limit}&page=${page}&q=${search}`
      );

      const fetched = data.data || [];
      setProducts(fetched);

      if (data.pagination?.totalData) {
        setTotalPages(Math.ceil(data.pagination.totalData / limit));
      } else {
        setTotalPages(fetched.length < limit ? page : page + 1);
      }
    } catch (error) {
      console.error("❌ fetchProducts error:", error);
      Toastify({
        text: "Gagal memuat data produk",
        style: { background: "#ef4444" },
      }).showToast();
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, [search, page]);

  
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  async function handleDelete(id) {
    try {
      await axios.delete(
        `https://api.p2.gc01aio.foxhub.space/apis/products/products/${id}`,
        {
          headers: { Authorization: `Bearer ${localStorage.access_token}` },
        }
      );

      Toastify({
        text: "✅ Produk berhasil dihapus",
        style: { background: "#4ade80", color: "black" },
      }).showToast();

      fetchProducts();
    } catch (error) {
      console.error("❌ Delete error:", error);
      Toastify({
        text: error.response?.data?.message || "Gagal menghapus produk",
        style: { background: "#ef4444", color: "white" },
      }).showToast();
    }
  }

  
  const canModify = (product) => {
    if (isAdmin) return true;
    return product.authorId === userId || product.UserId === userId;
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">📦 Product Management</h1>

      <div className="flex justify-between items-center mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
          className="border rounded-lg px-4 py-2 w-full md:w-1/3"
        />
        <div className="flex gap-3">
          {isAdmin && (
            <Link
              to="/add-staff"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              + Create Staff
            </Link>
          )}
          <Link
            to="/add"
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            + Add Product
          </Link>
        </div>
      </div>

      
      <div className="flex justify-end items-center gap-2 mb-3">
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          className={`px-4 py-2 rounded-md border ${
            page === 1
              ? "bg-gray-200 cursor-not-allowed text-gray-500"
              : "bg-white hover:bg-gray-100 text-gray-700"
          }`}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .slice(Math.max(0, page - 3), Math.min(totalPages, page + 2))
          .map((num) => (
            <button
              key={num}
              onClick={() => handlePageChange(num)}
              className={`px-3 py-1 rounded-md border ${
                num === page
                  ? "bg-green-600 text-white"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              {num}
            </button>
          ))}

        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
          className={`px-4 py-2 rounded-md border ${
            page === totalPages
              ? "bg-gray-200 cursor-not-allowed text-gray-500"
              : "bg-white hover:bg-gray-100 text-gray-700"
          }`}
        >
          Next
        </button>
      </div>

     
      {loading ? (
        <div className="flex justify-center items-center h-[60vh]">
          <img
            src={gifLoading}
            alt="Loading..."
            className="w-24 animate-bounce"
          />
        </div>
      ) : (
        <div className="overflow-x-auto shadow-md rounded-lg bg-white">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2 border">#</th>
                <th className="px-4 py-2 border">Image</th>
                <th className="px-4 py-2 border">Name</th>
                <th className="px-4 py-2 border">Author ID</th>
                <th className="px-4 py-2 border">Price</th>
                <th className="px-4 py-2 border">Stock</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((p, i) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="border px-4 py-2 text-center">
                      {(page - 1) * limit + i + 1}
                    </td>
                    <td className="border px-4 py-2 text-center">
                      <img
                        src={p.imgUrl}
                        alt={p.name}
                        className="w-16 h-16 object-cover rounded-md mx-auto"
                      />
                    </td>
                    <td className="border px-4 py-2">{p.name}</td>
                    <td className="border px-4 py-2 text-center">
                      {p.authorId || "-"}
                    </td>
                    <td className="border px-4 py-2 text-right">
                      Rp {p.price.toLocaleString()}
                    </td>
                    <td className="border px-4 py-2 text-center">{p.stock}</td>
                    <td className="border px-4 py-2 text-center">
                      <div className="flex justify-center gap-2 flex-wrap">
                        <Link
                          to={`/detail/${p.id}`}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                        >
                          Detail
                        </Link>

                        {canModify(p) && (
                          <>
                            <Link
                              to={`/edit/${p.id}`}
                              className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                            >
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(p.id)}
                              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                            >
                              Delete
                            </button>
                            
                            <button
                              onClick={() =>
                                navigate(`/upload-image/${p.id}`)
                              }
                              className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded"
                            >
                              Upload Image
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center text-gray-500 py-6 border"
                  >
                    Tidak ada produk ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
