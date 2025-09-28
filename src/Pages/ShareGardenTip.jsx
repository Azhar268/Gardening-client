import React, { useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthContext";

const ShareGardenTip = () => {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.uid) return;

    setLoading(true);

    const formData = new FormData(e.target);
    const tipData = Object.fromEntries(formData.entries());

    const payload = {
      ...tipData,
      email: user.email,
      name: user.displayName,
      uid: user.uid,
    };

    try {
      const res = await fetch("http://localhost:3000/gardenTips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Tip shared!",
          text: "Your garden tip has been posted successfully.",
          timer: 1500,
          showConfirmButton: false,
        });
        e.target.reset();
      } else {
        Swal.fire({
          icon: "error",
          title: "Error!",
          text: "Something went wrong while saving your tip.",
        });
      }
    } catch (err) {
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
    <div className="max-w-2xl mb-10 mx-auto p-4 sm:p-6 mt-8 sm:mt-10 bg-gray-900 text-white rounded-xl shadow-lg">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center">
        Share a Garden Tip
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        
        <fieldset className="flex flex-col space-y-1">
          <label className="text-sm sm:text-base">Title</label>
          <input
            type="text"
            name="title"
            placeholder="How I Grow Tomatoes Indoors"
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white text-sm sm:text-base"
            required
          />
        </fieldset>

        
        <fieldset className="flex flex-col space-y-1">
          <label className="text-sm sm:text-base">Plant Type / Topic</label>
          <input
            type="text"
            name="plantType"
            placeholder="Tomatoes, Herbs, etc."
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white text-sm sm:text-base"
            required
          />
        </fieldset>

        
        <fieldset className="flex flex-col space-y-1">
          <label className="text-sm sm:text-base">Difficulty</label>
          <select
            name="difficulty"
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white text-sm sm:text-base"
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </fieldset>

       
        <fieldset className="flex flex-col space-y-1">
          <label className="text-sm sm:text-base">Description</label>
          <textarea
            name="description"
            rows="4"
            placeholder="Share your gardening tip..."
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white text-sm sm:text-base"
            required
          ></textarea>
        </fieldset>

      
        <fieldset className="flex flex-col space-y-1">
          <label className="text-sm sm:text-base">Image URL</label>
          <input
            type="url"
            name="imageUrl"
            placeholder="https://example.com/image.jpg"
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white text-sm sm:text-base"
          />
        </fieldset>

        
        <fieldset className="flex flex-col space-y-1">
          <label className="text-sm sm:text-base">Category</label>
          <select
            name="category"
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white text-sm sm:text-base"
          >
            <option>Composting</option>
            <option>Plant Care</option>
            <option>Vertical Gardening</option>
            <option>Hydroponics</option>
            <option>Balcony Gardens</option>
          </select>
        </fieldset>

       
        <fieldset className="flex flex-col space-y-1">
          <label className="text-sm sm:text-base">Availability</label>
          <select
            name="availability"
            className="w-full border px-3 py-2 rounded-lg bg-gray-800 text-white text-sm sm:text-base"
          >
            <option>Public</option>
            <option>Hidden</option>
          </select>
        </fieldset>

       
        <fieldset className="flex flex-col space-y-1">
          <label className="text-sm sm:text-base">User Name</label>
          <input
            type="text"
            value={user?.displayName || ""}
            readOnly
            className="w-full border px-3 py-2 rounded-lg bg-gray-700 text-gray-300 text-sm sm:text-base"
          />
        </fieldset>

        
        <fieldset className="flex flex-col space-y-1">
          <label className="text-sm sm:text-base">User Email</label>
          <input
            type="email"
            value={user?.email || ""}
            readOnly
            className="w-full border px-3 py-2 rounded-lg bg-gray-700 text-gray-300 text-sm sm:text-base"
          />
        </fieldset>

        
        <input
          type="submit"
          value={loading ? "Submitting..." : "Submit Tip 🌱"}
          disabled={loading}
          className="btn w-full bg-green-600 hover:bg-green-700 transition text-sm sm:text-base"
        />
      </form>
    </div>
  );
};

export default ShareGardenTip;
