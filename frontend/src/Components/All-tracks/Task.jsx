import { useState } from "react";
import { Search, ShoppingCart } from "lucide-react"; // icons
import "./Task.css"; // for hero background only

export default function Task() {
  const [chatOpen, setChatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Banner */}
      <div className="w-full bg-rose-300 text-black py-2 text-center text-sm">
        <div className="font-semibold">2025 | FALL REGISTRATION OPEN!</div>
        <div>
          Make sure to enroll{" "}
          <span className="underline cursor-pointer">today!</span>
        </div>
      </div>

      {/* Navbar */}
      <header className="flex items-center justify-between flex-wrap px-8 py-4 bg-black text-white">
        {/* Logo */}
        <div className="flex-shrink-0">
          <img
            src="https://static.sites.cgmasteracademy.com/sites/6374f8659e43a6053287eeb0/theme/images/h-logo-color.svg?1741179132"
            alt="Logo"
            className="h-10"
          />
        </div>

        {/* Mobile Toggle */}
        <button
          className="text-2xl lg:hidden"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Nav Links */}
        <nav
          className={`${
            menuOpen
              ? "flex flex-col w-full mt-3 space-y-2"
              : "hidden lg:flex lg:space-x-6"
          }`}
        >
          <a href="#" className="hover:text-gray-400">
            ALL COURSES
          </a>
          <a href="#" className="hover:text-gray-400">
            ALL TRACKS
          </a>
          <a href="#" className="hover:text-gray-400">
            ACADEMICS
          </a>
          <a href="#" className="hover:text-gray-400">
            BLOG
          </a>
          <a href="#" className="text-emerald-400 font-semibold">
            GIFT CERTIFICATES
          </a>
        </nav>

        {/* Right Section */}
        <div className="hidden lg:flex gap-5 items-center">
          <button aria-label="Search" className="hover:text-gray-400">
            <Search size={20} />
          </button>
          <button aria-label="Cart" className="hover:text-gray-400">
            <ShoppingCart size={20} />
          </button>
          <button className="px-4 py-2 rounded-full bg-gray-800 hover:bg-gray-600">
            Log In
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="hero relative h-[80vh] flex items-center justify-center text-center text-white">
        <div className="relative z-10">
          <h1 className="text-6xl font-bold drop-shadow-md md:text-4xl sm:text-2xl">
            All Tracks
          </h1>
          <p className="mt-4 text-lg md:text-base sm:text-sm drop-shadow">
            Make your dream career your reality.
          </p>
        </div>
      </section>

      {/* Chat Bubble */}
      <div className="fixed bottom-6 right-6">
        {chatOpen ? (
          <div className="bg-white text-black rounded-2xl p-4 w-64 shadow-lg">
            <p>Hi, friend! How can we help you today?</p>
            <button
              className="mt-3 w-full py-2 rounded-lg bg-gray-800 text-white hover:bg-gray-600"
              onClick={() => setChatOpen(false)}
            >
              Close
            </button>
          </div>
        ) : (
          <button
            className="w-12 h-12 flex items-center justify-center rounded-full bg-red-600 text-white text-xl shadow-md hover:bg-red-700"
            onClick={() => setChatOpen(true)}
          >
            💬
          </button>
        )}
      </div>
    </div>
  );
}
