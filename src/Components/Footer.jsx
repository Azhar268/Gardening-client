import React from "react";
import { Link } from "react-router";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 py-10 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center sm:text-left">
        
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-green-400 mb-3 sm:mb-4">
            Contact Us
          </h3>
          <p className="text-sm sm:text-base">Email: support@bloomora.com</p>
          <p className="text-sm sm:text-base">Phone: +1 (555) 123-4567</p>
          <p className="text-sm sm:text-base">Location: Los Angeles, CA</p>
        </div>

        
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-green-400 mb-3 sm:mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <Link to="/terms" className="hover:text-green-400 transition text-sm sm:text-base">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-green-400 transition text-sm sm:text-base">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-green-400 transition text-sm sm:text-base">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-green-400 transition text-sm sm:text-base">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-green-400 mb-3 sm:mb-4">
            Follow Us
          </h3>
          <div className="flex justify-center sm:justify-start space-x-3 sm:space-x-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 sm:p-3 rounded-full bg-gray-800 hover:bg-green-600 transition"
            >
              <FaFacebookF className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 sm:p-3 rounded-full bg-gray-800 hover:bg-green-600 transition"
            >
              <FaTwitter className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 sm:p-3 rounded-full bg-gray-800 hover:bg-green-600 transition"
            >
              <FaInstagram className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 sm:p-3 rounded-full bg-gray-800 hover:bg-green-600 transition"
            >
              <FaYoutube className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>
      </div>

      
      <div className="mt-10 sm:mt-12 border-t border-gray-700 pt-4 sm:pt-6 text-center text-gray-500 text-xs sm:text-sm">
        © {new Date().getFullYear()} Bloomora. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
