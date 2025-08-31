import React, { useState } from "react";
import API from "../../api";

export default function RegisterModal({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    bloodType: "",
    phone: "",
    address: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", form);
      alert("Registration Successful!");
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg w-96 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-600 text-xl font-bold"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4">Register</h2>
        {error && <p className="text-red-600 mb-2">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="name" placeholder="Full Name"
            value={form.name} onChange={handleChange}
            className="w-full p-2 border rounded" required />
          <input type="email" name="email" placeholder="Email"
            value={form.email} onChange={handleChange}
            className="w-full p-2 border rounded" required />
          <input type="password" name="password" placeholder="Password"
            value={form.password} onChange={handleChange}
            className="w-full p-2 border rounded" required />
          <input type="text" name="bloodType" placeholder="Blood Type (e.g., O+)"
            value={form.bloodType} onChange={handleChange}
            className="w-full p-2 border rounded" required />
          <input type="text" name="phone" placeholder="Phone"
            value={form.phone} onChange={handleChange}
            className="w-full p-2 border rounded" />
          <input type="text" name="address" placeholder="Address"
            value={form.address} onChange={handleChange}
            className="w-full p-2 border rounded" />

          <button
            type="submit"
            className="bg-red-600 text-white w-full py-2 rounded hover:bg-red-700"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
