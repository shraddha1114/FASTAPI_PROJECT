"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const API = "http://127.0.0.1:8000";

export default function Dashboard() {
  const [assets, setAssets] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState("");
  const [dark, setDark] = useState(false);

  const [form, setForm] = useState({
    name: "",
    category: "",
    purchase_date: "",
    value: "",
    warranty: "",
    status: "",
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const fetchAssets = async () => {
    setLoading(true);
    const res = await fetch(`${API}/assets/`);
    const data = await res.json();
    setAssets(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openModal = (asset: any = null) => {
    if (asset) {
      setEditing(asset);
      setForm(asset);
    } else {
      setEditing(null);
      setForm({ name: "", category: "", purchase_date: "", value: "", warranty: "", status: "" });
    }
    setShowModal(true);
  };

  const saveAsset = async () => {
    const url = editing ? `${API}/assets/${editing.id}` : `${API}/assets/`;
    const method = editing ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        value: parseFloat(form.value) || 0,
        warranty: parseInt(form.warranty) || 0,
        is_assigned: editing ? editing.is_assigned : false,
      }),
    });

    setShowModal(false);
    showToast(editing ? "Updated ✅" : "Created ✅");
    fetchAssets();
  };

  const deleteAsset = async (id: number) => {
    await fetch(`${API}/assets/${id}`, { method: "DELETE" });
    showToast("Deleted ❌");
    fetchAssets();
  };

  const assignAsset = async (id: number) => {
    await fetch(`${API}/assign_asset/${id}`, { method: "PUT" });
    showToast("Assigned ✅");
    fetchAssets();
  };

  const filteredAssets = assets.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  const bg = dark
    ? "bg-gray-900 text-white"
    : "bg-gray-100 text-black";

  const card = dark
    ? "bg-gray-800 text-white"
    : "bg-white text-black";

  return (
    <div className={`flex min-h-screen ${bg}`}>
      {/* Sidebar */}
      <div className={`w-64 p-6 border-r ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
        <h2 className="text-2xl font-bold mb-6">⚡ Assets</h2>

        <button
          onClick={() => openModal()}
          className="w-full bg-blue-600 hover:bg-blue-700 transition p-2 rounded-xl text-white mb-4"
        >
          + Add Asset
        </button>

        <button
          onClick={() => setDark(!dark)}
          className="w-full bg-gray-500 hover:bg-gray-600 transition p-2 rounded-xl text-white"
        >
          Toggle {dark ? "Light" : "Dark"} Mode
        </button>
      </div>

      {/* Main */}
      <div className="flex-1 p-8">
        <div className="mb-6">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold"
          >
            🚀 Asset Management Dashboard
          </motion.h1>
          <p className="text-gray-500 mt-1">
            Manage and track company assets efficiently
          </p>
        </div>

        {/* Toast */}
        {toast && (
          <div className="fixed top-5 right-5 bg-black text-white px-4 py-2 rounded-xl shadow-lg">
            {toast}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {["Total", "Assigned", "Available"].map((label, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className={`${card} p-6 rounded-2xl shadow`}
            >
              <h3 className="text-lg">{label}</h3>
              <p className="text-2xl font-bold mt-2">
                {label === "Total"
                  ? assets.length
                  : label === "Assigned"
                  ? assets.filter((a) => a.is_assigned).length
                  : assets.filter((a) => !a.is_assigned).length}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Search */}
        <input
          placeholder="🔍 Search assets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-6 p-3 rounded-xl w-full border text-black"
        />

        {/* Table */}
        <div className={`${card} rounded-2xl p-6 shadow`}>
          {loading ? (
            <p className="animate-pulse">Loading...</p>
          ) : (
            <table className="w-full text-center">
              <thead>
                <tr className="border-b">
                  <th>ID</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Warranty</th>
                  <th>Value</th>
                  <th>Status</th>
                  <th>Assigned</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map((a) => (
                  <tr key={a.id} className="border-t">
                    <td>{a.id}</td>
                    <td>{a.name}</td>
                    <td>{a.category}</td>
                    <td>{a.warranty}</td>
                    <td>₹ {a.value}</td>
                    <td>{a.status}</td>
                    <td>{a.is_assigned ? "Yes" : "No"}</td>
                    <td className="space-x-2">
                      <button onClick={() => openModal(a)} className="bg-yellow-500 px-2 py-1 rounded text-white">Edit</button>
                      <button onClick={() => assignAsset(a.id)} className="bg-green-500 px-2 py-1 rounded text-white">Assign</button>
                      <button onClick={() => deleteAsset(a.id)} className="bg-red-500 px-2 py-1 rounded text-white">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white text-black p-6 rounded-2xl w-96"
            >
              <h2 className="text-xl mb-4">{editing ? "Edit" : "Create"} Asset</h2>

              {Object.keys(form).map((key) => (
                <input
                  key={key}
                  name={key}
                  type={key === "purchase_date" ? "date" : "text"}
                  value={(form as any)[key]}
                  onChange={handleChange}
                  placeholder={key}
                  className="border p-2 mb-2 w-full rounded"
                />
              ))}

              <div className="flex justify-between mt-3">
                <button onClick={() => setShowModal(false)} className="bg-gray-400 px-3 py-1 rounded">Cancel</button>
                <button onClick={saveAsset} className="bg-blue-600 text-white px-3 py-1 rounded">Save</button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
