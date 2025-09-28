
import React, { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthContext";


const Profile = () => {
  const { user } = useContext(AuthContext); 
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    avatar: "",
    bio: "",
    location: "",
    specialties: "",
    badges: "",
    status: "",
    age: "",
    tips: "",
    gender: "",
  });
  const [loading, setLoading] = useState(false);

  
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.uid) return;
      try {
        const res = await fetch(`http://localhost:3000/profiles/uid/${user.uid}`);
        const data = await res.json();
        if (data) {
          setProfile({
            name: data.name || "",
            email: data.email || user.email,
            avatar: data.avatar || "",
            bio: data.bio || "",
            location: data.location || "",
            specialties: data.specialties?.join(", ") || "",
            badges: data.badges?.join(", ") || "",
            status: data.status || "",
            age: data.age || "",
            tips: data.tips || "",
            gender: data.gender || "",
          });
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      }
    };
    fetchProfile();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!user?.uid) return;
    setLoading(true);

    const profileData = {
      ...profile,
      email: user.email,
      specialties: profile.specialties
        ? profile.specialties.split(",").map((s) => s.trim())
        : [],
      badges: profile.badges
        ? profile.badges.split(",").map((b) => b.trim())
        : [],
      uid: user.uid,
    };

    try {
      const res = await fetch(`http://localhost:3000/profiles/uid/${user.uid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData),
      });
      const data = await res.json();
      Swal.fire({
        icon: "success",
        title: "Profile saved!",
        text: data.message,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 mt-10 bg-gray-900 text-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Profile</h2>

      <form onSubmit={handleSave} className="space-y-4">
        <fieldset>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          />
        </fieldset>

        <fieldset>
          <label>Age</label>
          <input
            type="number"
            name="age"
            value={profile.age}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          />
        </fieldset>

        <fieldset>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            readOnly
            className="w-full border px-3 py-2 rounded-lg bg-gray-700 text-gray-300"
          />
        </fieldset>

        <fieldset>
          <label>Gender</label>
          <select
            name="gender"
            value={profile.gender}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            
          </select>
        </fieldset>

        <fieldset>
          <label>Avatar URL</label>
          <input
            type="url"
            name="avatar"
            value={profile.avatar}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          />
        </fieldset>

        <fieldset>
          <label>Bio</label>
          <textarea
            name="bio"
            value={profile.bio}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          />
        </fieldset>

        <fieldset>
          <label>Location</label>
          <input
            type="text"
            name="location"
            value={profile.location}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          />
        </fieldset>

        <fieldset>
          <label>Specialties (comma separated)</label>
          <input
            type="text"
            name="specialties"
            value={profile.specialties}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          />
        </fieldset>

        <fieldset>
          <label>Badges (comma separated)</label>
          <input
            type="text"
            name="badges"
            value={profile.badges}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          />
        </fieldset>

        <fieldset>
          <label>Status</label>
          <input
            type="text"
            name="status"
            value={profile.status}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          />
        </fieldset>

        <fieldset>
          <label>Tips Shared</label>
          <input
            type="number"
            name="tips"
            value={profile.tips}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white"
          />
        </fieldset>

        <input
          type="submit"
          className="btn w-full bg-green-600 hover:bg-green-700 transition"
          value={loading ? "Saving..." : "Save Profile"}
          disabled={loading}
        />
      </form>
    </div>
  );
};

export default Profile;
