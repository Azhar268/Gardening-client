import React from "react";
import { Link } from "react-router";
import { Leaf, Home } from "lucide-react";

const Error = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white px-4 sm:px-6 text-center">
     
      <div className="mb-6 sm:mb-8 animate-bounce">
        <Leaf size={60} className="sm:w-20 sm:h-20 text-green-400" />
      </div>

      
      <h1 className="text-5xl sm:text-7xl md:text-9xl font-extrabold text-green-500 tracking-widest">
        404
      </h1>

    
      <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl text-gray-300 max-w-sm sm:max-w-md md:max-w-lg mx-auto">
        Oops! Looks like this garden path doesn’t exist 🌿.  
        The page you’re looking for has withered away or never sprouted.
      </p>

    
      <Link
        to="/"
        className="mt-6 sm:mt-8 inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-xl bg-green-500 text-black font-semibold shadow-lg hover:bg-green-400 transition text-sm sm:text-base"
      >
        <Home size={18} className="sm:w-5 sm:h-5" /> Back to Home
      </Link>

     
      <div className="absolute bottom-4 sm:bottom-6 text-gray-500 text-xs sm:text-sm">
        🌱 Keep exploring and grow your garden with us!
      </div>
    </div>
  );
};

export default Error;
