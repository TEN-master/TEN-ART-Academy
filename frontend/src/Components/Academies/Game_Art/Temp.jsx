// import Button from './Button'
// // import wordmark from '/game-art-wordmark.svg';
// // import hero from '/game-art-hero.jpg';

// function Temp() {
//   return (
//     <>
//       <div className="[clip-path:polygon(0_0,100%_0,100%_calc(100%-24px),calc(100%-100px)_calc(100%-24px),calc(100%-120px)_100%,0_100%)] lg:[clip-path:polygon(0_0,100%_0,100%_calc(100%-24px),calc(100%-200px)_calc(100%-24px),calc(100%-220px)_100%,0_100%)] bg-[#262626] flex flex-col justify-center relative max-h-[1200px] min-h-[760px] lg:min-h-[956px]">
        
//         <div className="flex items-center text-white flex-col z-10 pt-8 mx-auto w-full max-w-[548px] md:max-w-[760px] max-w-[1280px] px-4 sm:px-6 xl:px-10 pb-[112px]">
//           <img src='/images/Game_Art-wordmark.svg'/>
          
//           <div className="font-[Urbanist,Arial,sans-serif] font-normal leading-[1.44] text-[18px] tracking-[0.72px] md:text-[22px] md:tracking-[0.88px] xl:text-[24px] xl:tracking-[0.96px] mt-5 text-center">
//             <p>
//               Gain the right skills, inspiration, and confidence to make an impact
//               in the amazing world of Game Art.
//             </p>
//           </div>
          
//          <Button/>
//         </div>
        
//         <div className="absolute w-full h-full z-[1] overflow-hidden">
//           <img
//             src='/images/Game_Art-hero-banner.jpg'
//             alt="cover image"
//             className="object-cover h-full w-full"
//             loading="eager"
//           />
//         </div>
        
//         <div className="bg-[linear-gradient(180deg,rgba(28,22,29,.17),rgba(28,22,29,.48)_44.72%,rgba(28,22,29,.92)_73.91%,#1c161d)] absolute w-full h-full z-[2]" />
//       </div>
//     </>
//   );
// }


// export default Temp;


import { useState } from "react";
import { Link } from "react-router-dom";
import Button from './Button';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AppsIcon from '@mui/icons-material/Apps';
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import GridMenuWrapper from "../../Header/GridMenuWrapper"

function Temp() {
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

          {/* <Link to="/cart" className="text-white hover:text-gray-300">
            <AppsIcon />
          </Link> */}
          <GridMenuWrapper/>

          <Link to="/conceptart">
            <img
              src="https://static.sites.cgmasteracademy.com/sites/6374f89f9e43a6053287eeb5/theme/images/g-logo-color.svg?1741171908"
              alt="Apps"
              className="h-10 w-10 cursor-pointer"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-6 font-semibold text-white">
            <Link to="/vfx" className="hover:text-gray-300">
              GAME COURSES
            </Link>
            <Link to="/tracks" className="hover:text-gray-300">
              GAME TRACKS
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
            GAME COURSES
          </Link>
          <Link
            to="/tracks"
            className="block hover:text-gray-300"
            onClick={() => setIsOpen(false)}
          >
            GAME TRACKS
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

      {/* 🔹 Hero Section */}
      <div className="[clip-path:polygon(0_0,100%_0,100%_calc(100%-24px),calc(100%-100px)_calc(100%-24px),calc(100%-120px)_100%,0_100%)] lg:[clip-path:polygon(0_0,100%_0,100%_calc(100%-24px),calc(100%-200px)_calc(100%-24px),calc(100%-220px)_100%,0_100%)] bg-[#262626] flex flex-col justify-center relative max-h-[1200px] min-h-[760px] lg:min-h-[956px] pt-20">
        
        <div className="flex items-center text-white flex-col z-10 pt-8 mx-auto w-full max-w-[548px] md:max-w-[760px] max-w-[1280px] px-4 sm:px-6 xl:px-10 pb-[112px]">
          <img src='/images/Game_Art-wordmark.svg' alt="wordmark"/>
          
          <div className="font-[Urbanist,Arial,sans-serif] font-normal leading-[1.44] text-[18px] tracking-[0.72px] md:text-[22px] md:tracking-[0.88px] xl:text-[24px] xl:tracking-[0.96px] mt-5 text-center">
            <p>
              Gain the right skills, inspiration, and confidence to make an impact
              in the amazing world of Game Art.
            </p>
          </div>
          
          <Button/>
        </div>
        
        <div className="absolute w-full h-full z-[1] overflow-hidden">
          <img
            src='/images/Game_Art-hero-banner.jpg'
            alt="cover image"
            className="object-cover h-full w-full"
            loading="eager"
          />
        </div>
        
        <div className="bg-[linear-gradient(180deg,rgba(28,22,29,.17),rgba(28,22,29,.48)_44.72%,rgba(28,22,29,.92)_73.91%,#1c161d)] absolute w-full h-full z-[2]" />
      </div>
    </>
  );
}

export default Temp;
