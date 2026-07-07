import React from 'react'
import {Search}  from "lucide-react";

const Header = () => {
  return (
    <div className="fixed top-0 left-70 w-[1150px] right-0 h-24 bg-[#f3f5f9] flex items-center justify-between px-10 z-50">

  {/* Search Bar */}
 <div className="w-[420px] relative">
  <Search
    size={20}
    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
  />

    <input
      type="text"
      placeholder="Search for topics, courses..."
      className="w-full h-12 rounded-xl px-5 pl-12 bg-white border border-gray-200 shadow-sm outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>

  {/* User Card */}
  <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-md border border-gray-200">
    <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-xl">
      {localStorage.getItem("userName")?.charAt(0).toUpperCase()}
    </div>

    <div>
      <h2 className="font-semibold text-gray-800">
        {localStorage.getItem("userName")}
      </h2>
      <p className="text-sm text-gray-500">
        Welcome Back 👋
      </p>
    </div>
  </div>

</div>
    
    
    
  ) 
}

export default Header
