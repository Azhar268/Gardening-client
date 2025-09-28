import React from "react";

const tools = [
  {
    name: "Garden Shovel",
    image: "https://i.ibb.co/FLKcRcnz/flat-lay-gardening-tools-with-copy-space.jpg",
    description: "Perfect for digging, planting, and soil turning.",
    benefit: "Durable steel blade, comfortable handle",
  },
  {
    name: "Watering Can",
    image: "https://i.ibb.co/gFHfbV3t/blue-watering-can.jpg",
    description: "Keep your plants hydrated evenly and efficiently.",
    benefit: "Lightweight, easy-to-pour spout",
  },
  {
    name: "Pruning Shears",
    image: "https://i.ibb.co/TD6zn6ZP/impressed-young-slavic-female-gardener-wearing-gardening-hat-stucks-out-tongue-holds-gardening-sciss.jpg",
    description: "Trim and shape your plants for healthy growth.",
    benefit: "Sharp blades, ergonomic design",
  },
  {
    name: "Gardening Gloves",
    image: "https://i.ibb.co/Y7JPKdSN/young-woman-gardener-with-black-gloves-small-organic-farm.jpg",
    description: "Protect your hands while working in the garden.",
    benefit: "Durable material, breathable and flexible",
  },
  {
    name: "Fertilizer",
    image: "https://i.ibb.co/wVdqvJB/gardener-growing-herbs-planter.jpg",
    description: "Boost plant growth and flowering naturally.",
    benefit: "Nutrient-rich and easy to apply",
  },
];

const GardenTools = () => {
  return (
    <div className="w-full px-4 sm:px-6 py-12 sm:py-16 bg-gradient-to-b from-black to-gray-900 text-white">
      
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold">
          🛠️ Gardening Tools & Supplies
        </h2>
        <p className="mt-3 max-w-3xl mx-auto text-gray-400 text-sm sm:text-base">
          Discover essential gardening tools and supplies to make your gardening easier and more enjoyable.
        </p>
      </div>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {tools.map((tool, idx) => (
          <div
            key={idx}
            className="rounded-xl shadow-lg overflow-hidden bg-gray-800 hover:scale-105 transform transition duration-300"
          >
            
            <img
              src={tool.image}
              alt={tool.name}
              className="w-full h-40 sm:h-48 md:h-56 object-cover"
            />
            
            <div className="p-4">
              <h3 className="text-base sm:text-lg font-semibold text-green-400">
                {tool.name}
              </h3>
              <p className="text-gray-300 mt-1 text-xs sm:text-sm">{tool.description}</p>
              <p className="text-green-500 font-medium mt-1 text-sm sm:text-base">
                {tool.benefit}
              </p>
              <button className="mt-3 w-full bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg font-semibold transition text-sm sm:text-base">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GardenTools;
