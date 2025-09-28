import React, { useEffect, useState, useContext } from "react";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../Provider/AuthContext";

const MyTips = () => {
  const { user } = useContext(AuthContext);
  const [tips, setTips] = useState([]);

  
  useEffect(() => {
    if (!user?.uid) return;
    const fetchTips = async () => {
      try {
        const res = await fetch(
          `http://localhost:3000/gardenTips/user/${user.uid}`
        );
        const data = await res.json();
        setTips(data);
      } catch (err) {
        console.error("Failed to load user tips:", err);
      }
    };
    fetchTips();
  }, [user]);

 
  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This tip will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`http://localhost:3000/gardenTips/${id}`, {
            method: "DELETE",
          });
          const data = await res.json();
          if (data.deletedCount > 0) {
            setTips((prev) => prev.filter((tip) => tip._id !== id));
            Swal.fire("Deleted!", "Your tip has been deleted.", "success");
          }
        } catch (err) {
          console.error(err);
          Swal.fire("Error", "Failed to delete tip.", "error");
        }
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 mt-10 mb-16 bg-gray-900 text-white rounded-xl shadow-lg">
      <h2 className="text-xl sm:text-2xl font-bold mb-6">🌱 My Tips</h2>

      {tips.length === 0 ? (
        <p className="text-gray-400">You haven’t added any tips yet.</p>
      ) : (
        <div className="overflow-x-auto">
        
          <table className="hidden sm:table w-full text-sm sm:text-base">
            <thead>
              <tr className="text-green-400 text-left">
                <th>Image</th>
                <th>Title</th>
                <th>Category</th>
                <th>Visibility</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tips.map((tip) => (
                <tr
                  key={tip._id}
                  className="hover:bg-gray-800 transition-colors"
                >
                  <td>
                    {tip.imageUrl ? (
                      <img
                        src={tip.imageUrl}
                        alt={tip.title}
                        className="w-16 h-16 object-cover rounded-md border border-gray-700"
                      />
                    ) : (
                      <span className="text-gray-500 italic">No Image</span>
                    )}
                  </td>
                  <td>{tip.title}</td>
                  <td>{tip.category}</td>
                  <td>{tip.availability}</td>
                  <td className="space-x-2 text-center">
                    <Link to={`/update-tip/${tip._id}`}>
                      <button className="btn btn-sm btn-outline btn-success">
                        ✏️ Update
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDelete(tip._id)}
                      className="btn btn-sm btn-outline btn-error"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          
          <div className="sm:hidden space-y-4">
            {tips.map((tip) => (
              <div
                key={tip._id}
                className="bg-gray-800 p-4 rounded-lg shadow-md space-y-2"
              >
                {tip.imageUrl ? (
                  <img
                    src={tip.imageUrl}
                    alt={tip.title}
                    className="w-full h-40 object-cover rounded-md"
                  />
                ) : (
                  <span className="text-gray-500 italic">No Image</span>
                )}
                <h3 className="text-lg font-semibold">{tip.title}</h3>
                <p className="text-sm text-gray-400">
                  Category: {tip.category}
                </p>
                <p className="text-sm text-gray-400">
                  Visibility: {tip.availability}
                </p>
                <div className="flex justify-between mt-2">
                  <Link to={`/update-tip/${tip._id}`}>
                    <button className="btn btn-sm btn-outline btn-success">
                      ✏️ Update
                    </button>
                  </Link>
                  <button
                    onClick={() => handleDelete(tip._id)}
                    className="btn btn-sm btn-outline btn-error"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MyTips;
