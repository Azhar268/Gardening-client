import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

const ExploreGardeners = () => {
  const [gardeners, setGardeners] = useState([]);

  useEffect(() => {
    const fetchGardeners = async () => {
      try {
        const res = await fetch("http://localhost:3000/profiles"); 
        const data = await res.json();
        setGardeners(data);
      } catch (err) {
        console.error("Failed to load gardeners:", err);
      }
    };
    fetchGardeners();
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 py-12 sm:py-16 bg-gradient-to-b from-gray-900 to-black text-white min-h-screen">
      
      <div className="text-center mb-10 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          👩‍🌾 Explore Gardeners
        </h2>
        <p className="mt-2 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Meet our amazing gardening community! Browse through passionate
          gardeners, their specialties, and tips they’ve shared.
        </p>
      </div>

      
      <div className="hidden md:grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {gardeners.map((gardener) => (
          <div
            key={gardener._id}
            className="card bg-gray-800 shadow-lg rounded-xl overflow-hidden hover:scale-105 transition"
          >
            
            <figure>
              <img
                src={gardener.avatar || "https://via.placeholder.com/400"}
                alt={gardener.name}
                className="h-60 w-full object-cover"
              />
            </figure>

            
            <div className="card-body p-5">
              <h3 className="card-title text-green-400">{gardener.name}</h3>
              <p className="text-sm text-gray-300 line-clamp-3">
                {gardener.bio}
              </p>

             
              <div className="mt-3 space-y-1 text-gray-400 text-sm">
                <p>
                  <span className="font-semibold">Age:</span>{" "}
                  {gardener.age || "N/A"}
                </p>
                <p>
                  <span className="font-semibold">Gender:</span>{" "}
                  {gardener.gender}
                </p>
                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  {gardener.status}
                </p>
                <p>
                  <span className="font-semibold">Location:</span>{" "}
                  {gardener.location}
                </p>
                <p>
                  <span className="font-semibold">Specialties:</span>{" "}
                  {gardener.specialties?.join(", ") || "None"}
                </p>
                <p>
                  <span className="font-semibold">Shared Tips:</span>{" "}
                  {gardener.tips}
                </p>
                <p>
                  <span className="font-semibold">Badges:</span>{" "}
                  {gardener.badges?.join(", ") || "None"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      
      <div className="block md:hidden mt-10">
        <Swiper
          pagination={{ clickable: true }}
          modules={[Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          className="mySwiper"
        >
          {gardeners.map((gardener) => (
            <SwiperSlide key={gardener._id}>
              <div className="card bg-gray-800 shadow-lg rounded-xl overflow-hidden">
                <figure>
                  <img
                    src={gardener.avatar || "https://via.placeholder.com/400"}
                    alt={gardener.name}
                    className="h-60 w-full object-cover"
                  />
                </figure>
                <div className="card-body p-5">
                  <h3 className="card-title text-green-400">{gardener.name}</h3>
                  <p className="text-sm text-gray-300 line-clamp-3">
                    {gardener.bio}
                  </p>
                  <p className="mt-2 text-gray-400 text-sm">
                    {gardener.location} •{" "}
                    {gardener.specialties?.join(", ") || "No specialties"}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ExploreGardeners;
