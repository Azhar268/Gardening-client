import React from "react";

const guides = [
  {
    name: "Aloe Vera",
    description: "A succulent plant known for its healing properties.",
    sunlight: "Indirect sunlight",
    water: "Every 2–3 weeks",
    difficulty: "Easy",
    image: "https://i.ibb.co/vx9Fqrzm/closeup-shot-aloe-vera-plant-clay-pot-wooden-surface.jpg",
  },
  {
    name: "Fiddle Leaf Fig",
    description: "Popular indoor plant with large green leaves.",
    sunlight: "Bright filtered light",
    water: "Once a week",
    difficulty: "Medium",
    image: "https://i.ibb.co/TDmTDwvM/close-up-collection-green-leafs-concept.jpg",
  },
  {
    name: "Rose",
    description: "Classic flowering plant, loves sunny gardens.",
    sunlight: "Full sun",
    water: "Twice a week",
    difficulty: "Medium",
    image: "https://i.ibb.co/yFhrHdtQ/close-up-set-pink-roses-outdoor.jpg",
  },
  {
    name: "Basil",
    description: "Aromatic herb perfect for cooking.",
    sunlight: "6–8 hours of sunlight",
    water: "Keep soil moist",
    difficulty: "Easy",
    image: "https://i.ibb.co/rGnM5F5m/close-up-leaves-veggies-greenhouse.jpg",
  },
  {
    name: "Snake Plant",
    description: "Low-maintenance plant, great for indoors.",
    sunlight: "Low to bright indirect light",
    water: "Every 3–4 weeks",
    difficulty: "Easy",
    image: "https://i.ibb.co/sv57gtN3/houseplant-with-long-leaves-pot-against-wooden-wall-lights.jpg",
  },
  {
    name: "Lavender",
    description: "Fragrant herb known for its calming aroma and purple blooms.",
    sunlight: "Full sun",
    water: "Once a week, well-drained soil",
    difficulty: "Easy",
    image: "https://i.ibb.co/4nPZMLHz/beautiful-lavender-field-background.jpg",
  },
];

const PlantCareGuides = () => {
  return (
    <div className="w-full px-4 sm:px-6 py-12 sm:py-16 bg-gradient-to-b from-gray-800 to-black text-white">
    
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          🌱 Plant Care Guides
        </h2>
        <p className="mt-3 max-w-3xl mx-auto text-gray-400 text-sm sm:text-base">
          Learn how to care for your favorite plants with detailed guides on
          sunlight, watering, and difficulty levels.
        </p>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
        {guides.map((guide, idx) => (
          <div
            key={idx}
            className="rounded-xl shadow-lg overflow-hidden bg-gray-800 hover:scale-105 transform transition duration-300"
          >
           
            <img
              src={guide.image}
              alt={guide.name}
              className="w-full h-40 sm:h-48 md:h-56 object-cover"
            />
            
            <div className="p-4">
              <h3 className="text-lg sm:text-xl font-bold text-green-400">
                {guide.name}
              </h3>
              <p className="text-gray-300 mt-1 text-sm sm:text-base">
                {guide.description}
              </p>
              <ul className="mt-2 text-gray-400 text-xs sm:text-sm space-y-1">
                <li>☀️ Sunlight: {guide.sunlight}</li>
                <li>💧 Water: {guide.water}</li>
                <li>⚡ Difficulty: {guide.difficulty}</li>
              </ul>
              <button className="mt-4 w-full bg-green-600 hover:bg-green-500 text-white py-2 rounded-lg font-semibold transition text-sm sm:text-base">
                Read Full Guide
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlantCareGuides;
