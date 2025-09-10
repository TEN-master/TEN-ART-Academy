// import GameArtHead from "../../../Pages/Academies/Game_Art/GameArtHead";


// function Head() {
//   return ( <>
//   <GameArtHead/>
//   </> );
// }

// export default Head;

// Head.jsx
// import GameArtHead from "../../../Pages/Academies/Game_Art/GameArtHead";
// import SearchIcon from '@mui/icons-material/Search';
// import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
// import AppsIcon from '@mui/icons-material/Apps';

// function Head() {
//   return (
//     <>
//       <nav className="w-full bg-gradient-to-r from-gray-800 to-gray-700 shadow-md">
//         <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">

//           <div className="flex items-center gap-4">
//             <a href="/">
//               <img
//                 src="https://static.sites.cgmasteracademy.com/sites/6374f8c39e43a6053287eebf/theme/images/h-logo-color.svg?1741171860"
//                 alt="Logo"
//                 className="h-8 w-auto cursor-pointer"
//               />
//             </a>

//             <a href="/cart" className="text-white hover:text-gray-300">
//               <AppsIcon className="h-6 w-6 cursor-pointer" />
//             </a>
//             <a href="/conceptart">
//               <img
//                 src="https://static.sites.cgmasteracademy.com/sites/6374f8c39e43a6053287eebf/theme/images/v-logo-color.svg?1741171860"
//                 alt="Apps"
//                 className="h-10 w-10 cursor-pointer"
//               />
//             </a>
//             <div className="hidden md:flex gap-6 font-semibold text-white">
//               <a href="/vfx" className="hover:text-gray-300">VFX COURSES</a>
//               <a href="/tracks" className="hover:text-gray-300">VFX TRACKS</a>
//             </div>
//           </div>

//          <div className="flex items-center gap-4">
//             <a href="/search" className="text-white hover:text-gray-300">
//               <SearchIcon className="h-6 w-6 cursor-pointer" />
//             </a>

//             <a href="/cart" className="text-white hover:text-gray-300">
//               <ShoppingCartIcon className="h-6 w-6 cursor-pointer" />
//             </a>

//             <a
//               href="/login"
//               className="px-4 py-1 rounded-full bg-gray-600 hover:bg-gray-500 text-white text-sm font-semibold transition"
//             >
//               LOG IN
//             </a>
//           </div>
//         </div>
//       </nav>

//       {/* 🔹 Page Content */}
//       <main>
//         <GameArtHead />
//       </main>
//     </>
//   );
// }

// export default Head;


import { useState } from "react";
import { Link } from "react-router-dom";
import vfxHead from "../../../Pages/Academies/VFX/Vfx";
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AppsIcon from '@mui/icons-material/Apps';
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

function Head() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
    <nav className="w-full bg-gradient-to-r from-gray-800 to-gray-700 shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3 md:py-4">

        {/* Left Section */}
        <div className="flex items-center gap-4">
          <Link to="/">
            <img
              src="https://static.sites.cgmasteracademy.com/sites/6374f8c39e43a6053287eebf/theme/images/h-logo-color.svg?1741171860"
              alt="Logo"
              className="h-8 w-auto cursor-pointer"
            />
          </Link>

          <Link to="/cart" className="text-white hover:text-gray-300">
            <AppsIcon />
          </Link>

          <Link to="/conceptart">
            <img
              src="https://static.sites.cgmasteracademy.com/sites/6374f8c39e43a6053287eebf/theme/images/v-logo-color.svg?1741171860"
              alt="Apps"
              className="h-10 w-10 cursor-pointer"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-6 font-semibold text-white">
            <Link to="/vfx" className="hover:text-gray-300">
              VFX COURSES
            </Link>
            <Link to="/tracks" className="hover:text-gray-300">
              VFX TRACKS
            </Link>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <Link to="/search" className="text-white hover:text-gray-300">
            <SearchIcon />
          </Link>

          <Link to="/cart" className="text-white hover:text-gray-300">
            <ShoppingCartIcon />
          </Link>

          <Link
            to="/login"
            className="px-4 py-1 rounded-full bg-gray-600 hover:bg-gray-500 text-white text-sm font-semibold transition hidden md:block"
          >
            LOG IN
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white md:hidden focus:outline-none"
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-4 pt-2 pb-4 space-y-3 text-white font-semibold">
          <Link
            to="/vfx"
            className="block hover:text-gray-300"
            onClick={() => setIsOpen(false)}
          >
            VFX COURSES
          </Link>
          <Link
            to="/tracks"
            className="block hover:text-gray-300"
            onClick={() => setIsOpen(false)}
          >
            VFX TRACKS
          </Link>
          <Link
            to="/login"
            className="block px-4 py-2 rounded-full bg-gray-600 hover:bg-gray-500 text-sm font-semibold"
            onClick={() => setIsOpen(false)}
          >
            LOG IN
          </Link>
        </div>
      )}
    </nav>

      {/* 🔹 Page Content */}
      <main>
        <vfxHead />
      </main>
    </>
  );
}

export default Head;


