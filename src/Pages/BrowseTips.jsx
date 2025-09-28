import React, { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { Link } from "react-router";

const BrowseTips = () => {
  const [tips, setTips] = useState([]);
  const [filteredTips, setFilteredTips] = useState([]);
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  
  useEffect(() => {
    const fetchTips = async () => {
      try {
        const res = await fetch("http://localhost:3000/gardenTips");
        const data = await res.json();

        const publicTips = data.filter((tip) => tip.availability === "Public");
        setTips(publicTips);
        setFilteredTips(publicTips); 
      } catch (err) {
        console.error("Failed to fetch tips:", err);
      }
    };
    fetchTips();
  }, []);

 
  const handleFilterChange = (e) => {
    const value = e.target.value;
    setSelectedDifficulty(value);

    if (value === "All") {
      setFilteredTips(tips);
    } else {
      setFilteredTips(tips.filter((tip) => tip.difficulty === value));
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-green-500">
        🌱 Browse Public Tips
      </h2>

      
      <div className="flex justify-center sm:justify-end mb-4">
        <select
          value={selectedDifficulty}
          onChange={handleFilterChange}
          className="select select-bordered w-40 sm:w-48"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

     
      <div className="hidden md:block overflow-x-auto bg-base-200 rounded-xl shadow-lg">
        <table className="table table-zebra w-full">
          <thead className="bg-green-700 text-white">
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Category</th>
              <th>Plant Type</th>
              <th>Difficulty</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTips.length > 0 ? (
              filteredTips.map((tip) => (
                <tr key={tip._id}>
                  <td>
                    <img
                      src={tip.imageUrl}
                      alt={tip.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  </td>
                  <td className="font-semibold">{tip.title}</td>
                  <td>{tip.category}</td>
                  <td>{tip.plantType}</td>
                  <td>
                    <span className="badge badge-outline badge-success">
                      {tip.difficulty}
                    </span>
                  </td>
                  <td>
                    <Link
                      to={`/tips/${tip._id}`}
                      className="btn btn-sm btn-outline btn-success flex items-center gap-2"
                    >
                      <Eye size={16} /> See More
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-6 text-gray-500">
                  No tips found 🌿
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
        {filteredTips.length > 0 ? (
          filteredTips.map((tip) => (
            <div
              key={tip._id}
              className="bg-base-200 rounded-xl shadow-md p-4 flex flex-col"
            >
              <img
                src={tip.imageUrl}
                alt={tip.title}
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <h3 className="font-bold text-lg">{tip.title}</h3>
              <p className="text-sm text-gray-400">{tip.category}</p>
              <p className="text-sm text-gray-400">{tip.plantType}</p>
              <span className="badge badge-success w-fit my-2">
                {tip.difficulty}
              </span>
              <Link
                to={`/tips/${tip._id}`}
                className="btn btn-sm btn-success mt-auto flex items-center gap-2"
              >
                <Eye size={16} /> See More
              </Link>
            </div>
          ))
        ) : (
          <p className="col-span-1 sm:col-span-2 text-center text-gray-500">
            No tips found 🌿
          </p>
        )}
      </div>
    </div>
  );
};

export default BrowseTips;
