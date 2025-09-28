import React, { useContext } from "react";
import CountUp from "react-countup";
import { Link } from "react-router";
import { AuthContext } from "../Provider/AuthContext";

const About = () => {
  const { user } = useContext(AuthContext); 

  return (
    <div className="w-full px-4 sm:px-6 md:px-10 py-16 sm:py-20 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto text-center">
        
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug">
          🌍 About Our Garden Community
        </h2>
        <p className="mt-4 text-gray-400 max-w-3xl mx-auto text-sm sm:text-base md:text-lg">
          We believe gardening is more than just planting—it’s about growing,
          sharing, and connecting with nature. Our mission is to bring together
          passionate gardeners from all walks of life to exchange knowledge,
          inspire creativity, and make the world a little greener.
        </p>

        
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-400">
              <CountUp end={10000} duration={10} separator="," />+
            </h3>
            <p className="mt-2 text-gray-300 text-sm sm:text-base">
              Active Gardeners
            </p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-400">
              <CountUp end={500} duration={10} separator="," />+
            </h3>
            <p className="mt-2 text-gray-300 text-sm sm:text-base">
              Shared Tips
            </p>
          </div>
          <div className="bg-gray-800 rounded-xl p-6 shadow-lg hover:scale-105 transition">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-green-400">
              <CountUp end={100} duration={10} separator="," />+
            </h3>
            <p className="mt-2 text-gray-300 text-sm sm:text-base">
              Plant Guides
            </p>
          </div>
        </div>

        
        {!user && (
          <div className="mt-10 sm:mt-12">
            <Link to="/signup">
              <button className="px-6 sm:px-8 py-3 bg-green-600 hover:bg-green-500 rounded-lg font-semibold shadow-lg text-sm sm:text-base md:text-lg transition">
                Join Our Community
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default About;
