import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router";
import { AuthContext } from "../Provider/AuthContext";
import Swal from "sweetalert2";

const UpdateTip = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tip, setTip] = useState(null);

 
  useEffect(() => {
    const fetchTip = async () => {
      try {
        const res = await fetch(`http://localhost:3000/gardenTips/${id}`);
        const data = await res.json();
        setTip(data);
      } catch (err) {
        console.error("Failed to fetch tip:", err);
      }
    };
    fetchTip();
  }, [id]);

  
  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedTip = Object.fromEntries(formData.entries());

    updatedTip.uid = user.uid;
    updatedTip.name = user.displayName;
    updatedTip.email = user.email;

    try {
      const res = await fetch(`http://localhost:3000/gardenTips/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTip),
      });
      const data = await res.json();
      if (data.modifiedCount > 0) {
        Swal.fire("✅ Success!", "Your tip has been updated.", "success");
        navigate("/mytips");
      } else {
        Swal.fire("ℹ️ No Change", "No updates were made.", "info");
      }
    } catch (err) {
      console.error(err);
      Swal.fire("❌ Error", "Failed to update tip.", "error");
    }
  };

  if (!tip) return <p className="text-center text-gray-400">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 mt-10 bg-gray-900 text-white rounded-xl shadow-lg">
      <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center sm:text-left">
        ✏️ Update Tip
      </h2>
      <form onSubmit={handleUpdate} className="space-y-4">
       
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="title"
            defaultValue={tip.title}
            placeholder="Title"
            className="input input-bordered w-full bg-gray-800 text-white"
          />
          <input
            type="text"
            name="category"
            defaultValue={tip.category}
            placeholder="Category"
            className="input input-bordered w-full bg-gray-800 text-white"
          />
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="plantType"
            defaultValue={tip.plantType}
            placeholder="Plant Type"
            className="input input-bordered w-full bg-gray-800 text-white"
          />
          <select
            name="difficulty"
            defaultValue={tip.difficulty}
            className="select select-bordered w-full bg-gray-800 text-white"
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>

       
        <textarea
          name="description"
          defaultValue={tip.description}
          placeholder="Description"
          className="textarea textarea-bordered w-full bg-gray-800 text-white"
          rows={4}
        />

        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="url"
            name="imageUrl"
            defaultValue={tip.imageUrl}
            placeholder="Image URL"
            className="input input-bordered w-full bg-gray-800 text-white"
          />
          <select
            name="availability"
            defaultValue={tip.availability}
            className="select select-bordered w-full bg-gray-800 text-white"
          >
            <option>Public</option>
            <option>Private</option>
          </select>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            value={user.displayName}
            readOnly
            className="input input-bordered w-full bg-gray-700 text-gray-300"
          />
          <input
            type="email"
            value={user.email}
            readOnly
            className="input input-bordered w-full bg-gray-700 text-gray-300"
          />
        </div>

        
        <button
          type="submit"
          className="btn w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
        >
          Update Tip
        </button>
      </form>
    </div>
  );
};

export default UpdateTip;
