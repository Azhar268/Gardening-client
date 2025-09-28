




import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { EffectCoverflow, Pagination } from "swiper/modules";
import { Link } from "react-router";

const GardenerSwiper = () => {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
   
    fetch("http://localhost:3000/profiles")
      .then((res) => res.json())
      .then((data) => {
        const active = data.filter((p) => p.status === "Active");
        setProfiles(active);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="w-full px-4 sm:px-6 lg:px-12 py-12 bg-gradient-to-b from-gray-900 via-gray-800 to-black">
     
      <div className="text-center mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-500 drop-shadow-lg">
          👨‍🌾 Meet Our Active Gardeners
        </h2>
        <p className="mt-2 text-gray-300 max-w-md sm:max-w-xl mx-auto text-sm sm:text-base">
          Connect with passionate gardeners sharing tips, knowledge, and love
          for plants. Explore their specialties and join the green community!
        </p>
      </div>

      
<div className="w-full px-2 sm:px-6 py-6 sm:py-10">
  <Swiper
    effect="coverflow"
    grabCursor={true}
    centeredSlides={true}
    slidesPerView={1.1}
    breakpoints={{
      640: { slidesPerView: 1.5 },   
      1024: { slidesPerView: 2.5 },  
      1440: { slidesPerView: 3 },    
    }}
    spaceBetween={20}
    coverflowEffect={{
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: false,
    }}
    pagination={{ clickable: true }}
    modules={[EffectCoverflow, Pagination]}
    className="mySwiper"
  >
    {profiles.map((profile) => (
      <SwiperSlide
        key={profile._id}
        className="w-72 h-96 flex items-center justify-center"
      >
        <div className="relative w-full h-full rounded-xl overflow-hidden shadow-lg">
          
          <img
            src={profile.avatar}
            alt={profile.name}
            className="w-full h-full object-cover"
          />
         
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
         
          <div className="absolute bottom-3 left-3 right-3">
            <h3 className="text-white text-lg font-bold">{profile.name}</h3>
            <p className="text-gray-300 text-sm">{profile.specialty}</p>
            
            <div className="flex flex-wrap gap-1 mt-2">
              {profile.badges?.map((badge, idx) => (
                <span
                  key={idx}
                  className="badge badge-sm bg-green-600 text-white border-0"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
</div>

      
      <div className="text-center mt-6 sm:mt-8">
        <Link to="/exploregardeners">
          <button className="btn btn-success px-4 sm:px-6 py-2 rounded-lg shadow-lg">
            Explore Gardeners
          </button>
        </Link>
      </div>
    </div>
  );
};

export default GardenerSwiper;




