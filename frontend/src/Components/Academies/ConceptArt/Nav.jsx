import React, { useState } from 'react'
import '../../../../src/./App.css'
import banner from '../../../../public/images/banner.webp'
import logo from '../../../../public/images/h-logo-color (1).svg'
import penLogo from '../../../../public/images/imgi_8_c-logo.svg'
import { CiSearch } from "react-icons/ci"
import { CiShoppingCart } from "react-icons/ci"
import { IoMdMenu } from "react-icons/io"
import concept from '../../../../public/images/concept-art-wordmark.svg'
import { PiDotsNineLight } from "react-icons/pi"
import { RxCross2 } from "react-icons/rx"

// for mobile
import conceptArt from "../../../../public/images/concept.webp"
import gameArt from "../../../../public/images/game.png"
import filmArt from "../../../../public/images/film.webp"
import HeroSection from './HeroSection'

function Nav() {
  let [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Mobile */}
      {menuOpen ? (
        <div className="w-[100%] h-[100vh] sticky top-0 z-50 lg:hidden xs:block flex justify-between items-center">
          {/* Mobile Top Bar */}
          <div className="flex justify-between p-2 bg-[#3C3533] gap-12 items-center h-15 xs:pl-0 sm:pl-4">
            <div className="flex px-2 gap-8 items-center">
              <img
                src={logo}
                alt=""
                className="w-auto xs:hidden sm:block md:block sm:h-8 md:h-10"
              />
              <img
                src={penLogo}
                alt=""
                className="w-auto h-7"
              />
            </div>

            <div className="flex gap-6 items-center">
              <CiSearch className="w-auto text-white h-6" />
              <CiShoppingCart className="w-auto text-white h-6" />
              <button className="px-[25px] py-[10px] rounded-full bg-slate-100 hidden lg:block hover:bg-[#3C6465] font-semibold hover:text-white cursor-pointer">
                LOG IN
              </button>
              <RxCross2
                onClick={() => setMenuOpen(false)}
                className="w-auto lg:hidden block text-white h-6"
              />
            </div>
          </div>

          {/* Mobile Menu Content */}
          <div className="w-full min-h-screen bg-gradient-to-b from-[#0f1115] to-[#1c1f26] text-white">
            {/* Spacing below nav */}
            <div className="pt-6 md:pt-8"></div>

            {/* Menu Items */}
            <div className="flex flex-col items-center gap-6 mb-6">
              <button className="text-sm md:text-base lg:text-lg font-large bg-gray-400 rounded-3xl px-[15px] py-[7px] hover:text-[#FE5A16] transition">
                Login
              </button>
              <button className="text-sm md:text-base lg:text-lg font-medium hover:text-[#FE5A16] transition">
                ART COURSES
              </button>
              <button className="text-sm md:text-base lg:text-lg font-medium hover:text-[#FE5A16] transition">
                ART TRACKS
              </button>
            </div>

            {/* Section Title */}
            <h1 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold mb-10">
              Academies
            </h1>

            {/* Cards Grid */}
            <div className="w-[90%] max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Concept Art Card */}
              <div className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer">
                <img
                  src={conceptArt}
                  alt="Concept Art"
                  className="w-full h-60 md:h-72 object-cover transform group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                  73 courses
                </div>
                <div className="absolute bottom-3 left-3">
                  <h2 className="text-lg md:text-xl font-bold">
                    CONCEPT ART + ILLUS
                  </h2>
                  <p className="text-sm">ACADEMY OF DESIGN</p>
                </div>
              </div>

              {/* Game Art Card */}
              <div className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer">
                <img
                  src={gameArt}
                  alt="Game Art"
                  className="w-full h-60 md:h-72 object-cover transform group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                  123 courses
                </div>
                <div className="absolute bottom-3 left-3">
                  <h2 className="text-lg md:text-xl font-bold">GAME ART</h2>
                  <p className="text-sm">ACADEMY OF DESIGN</p>
                </div>
              </div>

              {/* Film Art Card */}
              <div className="relative group overflow-hidden rounded-2xl shadow-lg cursor-pointer lg:col-start-2">
                <img
                  src={filmArt}
                  alt="Film Art"
                  className="w-full h-60 md:h-72 object-cover transform group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                  12 courses
                </div>
                <div className="absolute bottom-3 left-3">
                  <h2 className="text-lg md:text-xl font-bold">FILM ART</h2>
                  <p className="text-sm">ACADEMY OF DESIGN</p>
                </div>
              </div>
            </div>

            {/* View All Courses Button */}
            <div className="flex justify-center pb-4 mt-10">
              <button className="px-6 py-3 bg-[#FE5A16] text-white font-semibold rounded-full hover:bg-[#d94c12] transition">
                VIEW ALL COURSES
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full min-h-[100vh]">
          {/* Registration Banner */}
          <div className="w-full gap-1 py-2 bg-[#F6CBC4] flex justify-center flex-col items-center">
            <h1 className="font-bold xs:text-sm md:text-2xl">
              2025 | FALL REGISTRATION OPEN!
            </h1>
            <p className="md:text-[21px] xs:text-sm">Make sure to enroll today!</p>
          </div>

          {/* Hero Section with Banner */}
          <div
            className="w-full h-[100vh] overflow-x-hidden bg-cover bg-center"
            style={{
              backgroundImage: `url(${banner})`,
              clipPath:
                "polygon(0 0, 100% 0, 100% 100%, 100% 89%, 0 100%)",
            }}
          >
            {/* Navbar */}
            <div className="w-full md:h-20 h-16 flex justify-center border-b border-slate-50">
              <div className="w-[82%] h-full flex items-center">
                {/* Left Logo & Menu */}
                <div className="border-r flex justify-between gap-2 border-slate-50 xs:hidden sm:h-full sm:flex sm:items-center">
                  <img
                    src={logo}
                    alt="logo"
                    className="w-auto h-8 sm:h-10 lg:h-12"
                  />
                  <div className="pr-8 sm:pr-12">
                    <PiDotsNineLight className="text-white cursor-pointer hover:rounded-full hover:bg-slate-500 text-2xl sm:text-3xl md:text-4xl lg:text-5xl" />
                  </div>
                </div>

                {/* Middle & Right */}
                <div className="w-[100%] flex justify-between items-center">
                  <div className="flex gap-12 items-center h-10 xs:pl-0 sm:pl-4">
                    <div className="flex items-center">
                      <img
                        src={penLogo}
                        alt=""
                        className="w-auto sm:h-8 md:h-10"
                      />
                    </div>

                    <div className="xs:hidden lg:block">
                      <ul className="flex items-center text-sm md:text-base gap-6 text-[14px] font-[500] text-white">
                        <li>ART COURSES</li>
                        <li>ART TRACKS</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-6 items-center">
                    <CiSearch className="w-auto text-white h-6 md:h-7" />
                    <CiShoppingCart className="w-auto text-white h-6 md:h-7" />
                    <button className="px-[25px] py-[10px] rounded-full bg-slate-100 hidden lg:block hover:bg-[#3C6465] font-semibold hover:text-white cursor-pointer">
                      LOG IN
                    </button>
                    <IoMdMenu
                      onClick={() => setMenuOpen(true)}
                      className="w-auto lg:hidden block text-white h-6 md:h-8"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Concept Art Hero Text */}
            <div className="w-auto h-[80vh] px-4 flex flex-col gap-8 items-center justify-center">
              <img src={concept} alt="" className="w-auto h-18" />
              <p className="text-white text-center md:text-2xl sm:text-lg text-lg">
                Fast-track your career with personalized Concept Art and <br />
                Illustration courses and industry mentorship.
              </p>
              <button className="px-[25px] py-[10px] font-semibold bg-[#FE5A16] text-white cursor-pointer hover:opacity-60 rounded-full">
                VIEW COURSES
              </button>
            </div>
          </div>

          {/* Video Section */}
          <div className="w-full relative xs:bottom-[150px] sm:bottom-[190px] flex items-center justify-center rounded-2xl">
            <div className="w-[90%] aspect-video lg:h-[650px] lg:aspect-auto rounded-2xl overflow-hidden">
              <iframe
                className="w-full h-full rounded-2xl"
                src="https://www.youtube.com/embed/H35cYav3xMY?controls=0&showinfo=0&rel=0&autoplay=1&loop=1&mute=1&playlist=H35cYav3xMY&modestbranding=1&vq=hd1080&hd=1"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>

          <HeroSection />
        </div>
      )}
    </>
  )
}

export default Nav
