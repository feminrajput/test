import React, { useEffect, useState } from "react";
import API from "../api";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await API.get("/auth/profile");
      setProfile(res.data);
    };
    const fetchDonations = async () => {
      const res = await API.get("/donations");
      setDonations(res.data);
    };
    fetchProfile();
    fetchDonations();
  }, []);

  if (!profile) return <p className="text-center mt-20">Loading profile...</p>;

  return (
    <div className="max-w-4xl mx-auto py-20 px-6">
      <h2 className="text-3xl font-bold mb-6">My Profile</h2>
      <div className="bg-gray-50 p-6 rounded-lg shadow mb-10">
        <p><b>Name:</b> {profile.name}</p>
        <p><b>Email:</b> {profile.email}</p>
        <p><b>Blood Type:</b> {profile.bloodType}</p>
        <p><b>Phone:</b> {profile.phone}</p>
        <p><b>Address:</b> {profile.address}</p>
      </div>

      <h3 className="text-2xl font-bold mb-4">Donation History</h3>
      {donations.length === 0 ? (
        <p className="text-gray-600">No donations yet.</p>
      ) : (
        <ul className="space-y-3">
          {donations.map((d) => (
            <li key={d._id} className="bg-white p-4 shadow rounded flex justify-between">
              <span>{d.hospital}</span>
              <span>{d.quantity} ml</span>
              <span>{new Date(d.date).toLocaleDateString()}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
