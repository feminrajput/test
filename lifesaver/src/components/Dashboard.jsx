import React, { useEffect, useState } from "react";
import API from "../api";

/*export default function Dashboard() {
  const [stats, setStats] = useState({ totalDonations: 0, totalQuantity: 0, livesSaved: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get("/donations/stats");
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching stats", err);
      }
    };
    fetchStats();
  }, []);

  return (
    <section id="dashboard" className="py-20 bg-gray-100">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">Donor Dashboard</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-red-50 p-6 rounded-xl text-center shadow">
            <h3 className="text-3xl font-bold text-red-600">{stats.totalDonations}</h3>
            <p className="text-gray-600">Total Donations</p>
          </div>
          <div className="bg-red-50 p-6 rounded-xl text-center shadow">
            <h3 className="text-3xl font-bold text-red-600">{stats.totalQuantity} ml</h3>
            <p className="text-gray-600">Blood Donated</p>
          </div>
          <div className="bg-red-50 p-6 rounded-xl text-center shadow">
            <h3 className="text-3xl font-bold text-red-600">
              {Math.round(stats.livesSaved)}
            </h3>
            <p className="text-gray-600">Lives Saved</p>
          </div>
        </div>
      </div>
    </section>
  );
}*/


export default function Dashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await API.get("/auth/users");
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-heading text-red-600 mb-6">Dashboard</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border">Name</th>
              <th className="py-2 px-4 border">Email</th>
              <th className="py-2 px-4 border">Blood Type</th>
              <th className="py-2 px-4 border">Phone</th>
              <th className="py-2 px-4 border">Address</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id} className="text-center">
                <td className="py-2 px-4 border">{u.name}</td>
                <td className="py-2 px-4 border">{u.email}</td>
                <td className="py-2 px-4 border">{u.bloodType}</td>
                <td className="py-2 px-4 border">{u.phone}</td>
                <td className="py-2 px-4 border">{u.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
