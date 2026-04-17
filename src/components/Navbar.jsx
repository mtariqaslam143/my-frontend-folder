import React from 'react';
import { Link } from 'react-router-dom'; // Routing ke liye Link zaroori hai

const Navbar = ({ cartCount }) => { // <--- Props mein cartCount liya
  return (
    <nav className="bg-white shadow-lg py-4 px-6 flex justify-between items-center sticky top-0 z-50">
      {/* Logo - Ab ye home page par le kar jayega */}
      <Link to="/" className="text-2xl font-black text-blue-700 tracking-tighter">
        E-BAZAR
      </Link>

      {/* Search Bar */}
      <div className="hidden md:flex flex-1 mx-10">
        <input 
          type="text" 
          placeholder="Search products, vendors..." 
          className="w-full border border-gray-300 rounded-l-md px-4 py-2 outline-none focus:border-blue-500"
        />
        <button className="bg-blue-600 text-white px-6 py-2 rounded-r-md hover:bg-blue-700">
          Search
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-6 font-medium text-gray-700">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        
        {/* Yahan Cart ka number dynamic ho gaya */}
        <Link to="/cart" className="hover:text-blue-600 flex items-center gap-1">
          Cart <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-sm font-bold">
            ({cartCount})
          </span>
        </Link>

        <Link to="/login" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition">
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;