import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router";
import { AuthContext } from "../Provider/AuthContext";
import Swal from "sweetalert2";
import { Heart } from "lucide-react";

const TipDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [tip, setTip] = useState(null);
  const [liked, setLiked] = useState(false);

 
  const fetchTip = async () => {
    try {
      const res = await fetch(`http://localhost:3000/gardenTips/${id}`);
      const data = await res.json();
      setTip(data);
    } catch (err) {
      console.error("Failed to fetch tip:", err);
    }
  };

  useEffect(() => {
    fetchTip();
  }, [id]);


  const handleLike = async () => {
    if (!user) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "You must be logged in to like a tip!",
      });
      return;
    }

    try {
      const action = liked ? "unlike" : "like";

      const res = await fetch(
        `http://localhost:3000/gardenTips/${id}/like`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action }),
        }
      );

      if (!res.ok) throw new Error("Failed to update like");

      setLiked(!liked);
      fetchTip(); 

      Swal.fire({
        icon: liked ? "info" : "success",
        title: liked ? "Like removed" : "Liked ❤️",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("Error updating like:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update like. Please try again.",
      });
    }
  };

  if (!tip) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-gray-400">
        Loading tip details...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 bg-gray-900 text-white rounded-xl shadow-lg mt-10 mb-16">
      <div className="flex flex-col md:flex-row gap-6">
       
        <img
          src={tip.imageUrl}
          alt={tip.title}
          className="w-full md:w-1/2 h-56 sm:h-64 md:h-72 object-cover rounded-lg shadow-md"
        />

       
        <div className="flex-1 space-y-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-green-400">
            {tip.title}
          </h1>
          <p className="text-gray-300 text-sm sm:text-base">{tip.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <p>
              <span className="font-semibold">Category:</span> {tip.category}
            </p>
            <p>
              <span className="font-semibold">Plant Type:</span> {tip.plantType}
            </p>
            <p>
              <span className="font-semibold">Difficulty:</span>{" "}
              <span className="badge badge-outline badge-success">
                {tip.difficulty}
              </span>
            </p>
            <p>
              <span className="font-semibold">Shared By:</span> {tip.name} (
              {tip.email})
            </p>
          </div>

         
          <button
            onClick={handleLike}
            className={`btn mt-4 flex items-center justify-center gap-2 w-full sm:w-auto ${
              liked ? "bg-red-600 hover:bg-red-700" : "btn-outline"
            }`}
          >
            <Heart
              size={18}
              className={liked ? "fill-current text-white" : ""}
            />
            {liked ? "Liked" : "Like"} ({tip.totalLiked || 0})
          </button>
        </div>
      </div>
    </div>
  );
};

export default TipDetails;
