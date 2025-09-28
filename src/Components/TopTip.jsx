import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-cube";
import "swiper/css/pagination";
import { EffectCube, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router";
import { Heart } from "lucide-react";

const TopTip = () => {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/gardenTips?limit=6")
      .then((res) => res.json())
      .then((data) => setTips(data))
      .catch((err) => console.error("Error fetching tips:", err));
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 py-12 sm:py-16 bg-gradient-to-b from-black to-gray-800 text-white">
      
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          🌿 Top Trending Garden Tips
        </h2>
  <p className="mt-2 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
          Discover the most loved gardening tips from our community. Learn,
          share, and grow together!
        </p>
      </div>

    
      <div className="w-full sm:w-5/6 md:w-2/3 mx-auto">
        <Swiper
          effect="cube" grabCursor={true}
          cubeEffect={{
            shadow: true,
            slideShadows: true,
            shadowOffset: 20,
            shadowScale: 0.94,
          }}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          modules={[EffectCube, Pagination, Autoplay]}
          className="mySwiper"
        >
          {tips.map((tip) => (
            <SwiperSlide key={tip._id}>
              <div className="relative rounded-xl overflow-hidden shadow-lg">
  
           <img
         src={tip.imageUrl}
           alt={tip.title}
                  className="w-full h-56 sm:h-72 md:h-96 lg:h-[32rem] object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
 <div className="absolute bottom-4 left-4 right-4">
             <h3 className="text-lg sm:text-xl font-bold">{tip.title}</h3>
           <p className="text-xs sm:text-sm text-gray-300 line-clamp-2">
                    {tip.description}
                  </p>
       <div className="mt-2 flex items-center justify-between">
                    <div className="text-xs sm:text-sm text-green-400 font-semibold">
                      {tip.plantType} • {tip.difficulty}
                    </div>

                    <div className="flex items-center gap-1 text-pink-500 font-medium text-xs sm:text-sm">
                      <Heart size={14} className="fill-current" />
                      <span>{tip.totalLiked || 0}</span>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      
      <div className="text-center mt-8">
        <Link to="/browsetips">
          <button className="btn btn-success px-5 sm:px-6 py-2 rounded-lg shadow-lg text-sm sm:text-base">
            Explore Tips
          </button>
        </Link>
      </div>
    </div>
  );
};

export default TopTip;
