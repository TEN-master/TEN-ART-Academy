import React from "react";
import { Link } from "react-router-dom";
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AppsIcon from '@mui/icons-material/Apps';


const Navbar = ({ onAppsClick }) => {
  return (
    <nav className="bg-[#1f1f1f] text-white px-6 py-4 flex items-center justify-around">
      {/* Left Side */}
    <div>
      {/* Navigation Links */}
      <div className="flex items-center space-x-6 font-semibold text-sm ">
          <img src="https://static.sites.cgmasteracademy.com/sites/6374f8659e43a6053287eeb0/theme/images/h-logo-color.svg?1741179132" alt="CGMA Logo" className="h-6" />
        <button onClick={onAppsClick}><AppsIcon/></button>      
        <Link to="/" className="hover:text-gray-300">ALL COURSES</Link>
        <Link to="/tracks" className="hover:text-gray-300">ALL TRACKS</Link>
        <Link to="/academies" className="hover:text-gray-300">ACADEMIES</Link>
        <Link to="/blog" className="hover:text-gray-300">BLOG</Link>
        <Link to="/gift-certificates" className="text-green-500 hover:text-green-400">GIFT CERTIFICATES</Link>
      </div>
      </div>
      {/* Right Side */}
      <div className="flex items-center space-x-4">
        <SearchIcon />
        <ShoppingCartIcon/>
        <button className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-1 rounded-full font-semibold text-sm">
          LOG IN
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

