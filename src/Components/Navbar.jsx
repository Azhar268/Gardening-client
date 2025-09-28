


import React, { use } from 'react';
import { NavLink } from 'react-router';
import { FiLogOut } from 'react-icons/fi';
import { FaUserCircle } from 'react-icons/fa';
import { AuthContext } from '../Provider/AuthContext';
import { PiPlantBold } from "react-icons/pi";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = use(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  return (
    <div className="">
      <div className="navbar px-4 md:px-10 bg-base-100 shadow-sm">
       
        <div className="navbar-start">
          <div className="flex gap-2 items-center">
            <PiPlantBold className="h-12 w-10 bg-transparent" />
            <img
              className="w-32 md:w-42"
              src="https://i.ibb.co/7Jt04ZFY/Bloomora-removebg-preview.png"
              alt="logo text"
            />
          </div>
        </div>

       
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal font-semibold gap-4">
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-300" to="/">Home</NavLink>
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-300" to="/exploregardeners">Explore Gardeners</NavLink>
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-300" to="/browsetips">Browse Tips</NavLink>
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-300" to="/mytips">My Tip</NavLink>
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-300" to="/sharegardentip">Share Garden Tip</NavLink>
          </ul>
        </div>

       
        <div className="navbar-end flex items-center gap-2">
          
          <div className="lg:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="btn btn-ghost"
            >
              {menuOpen ? <HiX size={24} /> : <HiOutlineMenu size={24} />}
            </button>
          </div>

          <div className="hidden lg:flex gap-4 items-center">
            {!user ? (
              <>
                <NavLink to="/signin" className="btn hover:bg-[#0084FF] hover:text-white rounded-2xl">Sign In</NavLink>
                <NavLink to="/signup" className="btn hover:bg-[#0084FF] hover:text-white rounded-2xl">Sign Up</NavLink>
              </>
            ) : (
              <>
                <button
                  onClick={handleLogout}
                  className="btn btn-outline text-red-500 hover:bg-red-500 hover:text-white rounded-2xl"
                >
                  <FiLogOut size={18} />
                  Logout
                </button>

                <div className="dropdown dropdown-end">
                  <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                    {user.photoUrl ? (
                      <img className="w-10 rounded-full" src={user.photoUrl} alt="profile" />
                    ) : (
                      <FaUserCircle className="w-8 h-8 text-gray-700" />
                    )}
                  </div>
                  <ul
                    tabIndex={0}
                    className="mt-3 z-[1] p-4 shadow menu menu-sm dropdown-content bg-gray-400 rounded-box w-64 space-y-2 text-sm"
                  >
                    <li><span className="font-bold text-black">{user.displayName || "Anonymous User"}</span></li>
                    <li><span className="text-xs text-black">{user.email}</span></li>
                    <li><NavLink to="/profile" className="text-blue-600 btn rounded-3xl hover:underline">Edit Profile</NavLink></li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

     
      {menuOpen && (
        <div className="lg:hidden bg-base-100 shadow-md px-6 py-4 space-y-3">
          <ul className="flex flex-col font-semibold gap-3">
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-600" to="/">Home</NavLink>
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-600" to="/exploregardeners">Explore Gardeners</NavLink>
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-600" to="/browsetips">Browse Tips</NavLink>
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-600" to="/mytips">My Tip</NavLink>
            <NavLink className="hover:bg-[#0084FF] hover:text-white rounded-full px-3 py-1 text-gray-600" to="/sharegardentip">Share Garden Tip</NavLink>
          </ul>

          <div className="pt-4 border-t">
            {!user ? (
              <div className="flex flex-col gap-2">
                <NavLink to="/signin" className="btn hover:bg-[#0084FF] hover:text-white rounded-2xl">Sign In</NavLink>
                <NavLink to="/signup" className="btn hover:bg-[#0084FF] hover:text-white rounded-2xl">Sign Up</NavLink>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleLogout}
                  className="btn btn-outline text-red-500 hover:bg-red-500 hover:text-white rounded-2xl"
                >
                  <FiLogOut size={18} />
                  Logout
                </button>
                <NavLink to="/profile" className="btn btn-ghost flex items-center gap-2">
                  {user.photoUrl ? (
                    <img className="w-8 h-8 rounded-full" src={user.photoUrl} alt="profile" />
                  ) : (
                    <FaUserCircle className="w-6 h-6 text-gray-700" />
                  )}
                  <span>{user.displayName || "Anonymous User"}</span>
                </NavLink>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
