<<<<<<< HEAD
// import React from "react";
// import { Link } from "react-router-dom";
// import SearchIcon from '@mui/icons-material/Search';
// import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
// import AppsIcon from '@mui/icons-material/Apps';
=======
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AppsIcon from '@mui/icons-material/Apps';
>>>>>>> c4c3588b1e8b025033d9e8d14e592d6e38dcd574


// const Navbar = ({ onAppsClick }) => {
//   return (
//     <nav className="bg-[#1f1f1f] text-white px-6 py-4 flex items-center justify-around">
//       {/* Left Side */}
//     <div>
//       {/* Navigation Links */}
//       <div className="flex items-center space-x-6 font-semibold text-sm ">
//           <img src="https://static.sites.cgmasteracademy.com/sites/6374f8659e43a6053287eeb0/theme/images/h-logo-color.svg?1741179132" alt="CGMA Logo" className="h-6" />
//         <button onClick={onAppsClick}><AppsIcon/></button>      
//         <Link to="/" className="hover:text-gray-300">ALL COURSES</Link>
//         <Link to="/tracks" className="hover:text-gray-300">ALL TRACKS</Link>
//         <Link to="/academies" className="hover:text-gray-300">ACADEMIES</Link>
//         <Link to="/blog" className="hover:text-gray-300">BLOG</Link>
//         <Link to="/gift-certificates" className="text-green-500 hover:text-green-400">GIFT CERTIFICATES</Link>
//       </div>
//       </div>
//       {/* Right Side */}
//       <div className="flex items-center space-x-4">
//         <SearchIcon />
//         <ShoppingCartIcon/>
//         <button className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-1 rounded-full font-semibold text-sm">
//           LOG IN
//         </button>
//         <Link to="/signup" className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-1 rounded-full font-semibold text-sm">
//           SIGN UP
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AppsIcon from "@mui/icons-material/Apps";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Navbar = ({ onAppsClick }) => {
<<<<<<< HEAD
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#1f1f1f] text-white fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Section */}
          <div className="flex items-center space-x-4">
            <Link to="/">
              <img
                src="https://static.sites.cgmasteracademy.com/sites/6374f8659e43a6053287eeb0/theme/images/h-logo-color.svg?1741179132"
                alt="CGMA Logo"
                className="h-6 w-auto"
              />
            </Link>

            <button onClick={onAppsClick} className="hover:text-gray-300">
              <AppsIcon />
            </button>

            {/* Desktop Links */}
            <div className="hidden md:flex space-x-6 font-semibold text-sm">
              <Link to="/" className="hover:text-gray-300">ALL COURSES</Link>
              <Link to="/tracks" className="hover:text-gray-300">ALL TRACKS</Link>
              <Link to="/academies" className="hover:text-gray-300">ACADEMIES</Link>
              <Link to="/blog" className="hover:text-gray-300">BLOG</Link>
              <Link to="/gift-certificates" className="text-green-500 hover:text-green-400">
                GIFT CERTIFICATES
              </Link>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <button className="hover:text-gray-300">
              <SearchIcon />
            </button>
            <button className="hover:text-gray-300">
              <ShoppingCartIcon />
            </button>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex space-x-3">
              <Link
                to="/login"
                className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-1 rounded-full font-semibold text-sm"
              >
                LOG IN
              </Link>
              <Link
                to="/signup"
                className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-1 rounded-full font-semibold text-sm"
              >
                SIGN UP
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="focus:outline-none"
              >
                {isOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-2 space-y-2 pb-4 border-t border-gray-700">
            <Link
              to="/"
              className="block px-2 py-2 hover:text-gray-300 font-semibold"
              onClick={() => setIsOpen(false)}
            >
              ALL COURSES
            </Link>
            <Link
              to="/tracks"
              className="block px-2 py-2 hover:text-gray-300 font-semibold"
              onClick={() => setIsOpen(false)}
            >
              ALL TRACKS
            </Link>
            <Link
              to="/academies"
              className="block px-2 py-2 hover:text-gray-300 font-semibold"
              onClick={() => setIsOpen(false)}
            >
              ACADEMIES
            </Link>
            <Link
              to="/blog"
              className="block px-2 py-2 hover:text-gray-300 font-semibold"
              onClick={() => setIsOpen(false)}
            >
              BLOG
            </Link>
            <Link
              to="/gift-certificates"
              className="block px-2 py-2 text-green-500 hover:text-green-400 font-semibold"
              onClick={() => setIsOpen(false)}
            >
              GIFT CERTIFICATES
            </Link>
            <Link
              to="/login"
              className="block px-2 py-2 bg-gray-600 hover:bg-gray-500 rounded-full text-center font-semibold"
              onClick={() => setIsOpen(false)}
            >
              LOG IN
            </Link>
            <Link
              to="/signup"
              className="block px-2 py-2 bg-gray-600 hover:bg-gray-500 rounded-full text-center font-semibold"
              onClick={() => setIsOpen(false)}
            >
              SIGN UP
            </Link>
          </div>
        )}
=======
  const navigate = useNavigate(); 
  return (
    <nav className="bg-[#1f1f1f] text-white px-6 py-4 flex items-center justify-around">
      {/* Left Side */}
    <div>
      {/* Navigation Links */}
      <div className="flex items-center space-x-6 font-semibold text-sm ">
          <img src="https://tse1.mm.bing.net/th/id/OIP.PP4EJ-fvMQV0mYuAbqXhFgHaCP?cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3" alt="CGMA Logo" className="h-6" />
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
        <button onClick={() => navigate("/login")} className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-1 rounded-full font-semibold text-sm cursor-pointer">
          LOG IN
        </button>
>>>>>>> c4c3588b1e8b025033d9e8d14e592d6e38dcd574
      </div>
    </nav>
  );
};

export default Navbar;






