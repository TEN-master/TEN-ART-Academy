import React from 'react';

import { Link } from 'react-router-dom';
import { FaTwitter, FaFacebook, FaInstagram, FaYoutube, FaVimeoV, FaLinkedin, FaPinterest } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-10 px-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">

        
        <div>
          <h2 className="text-xl font-bold text-white mb-3">TEN ART ACADEMY</h2>
          <p className="mb-2 text-white">0-0000-000-00</p>
          <Link to="/appointment" className="underline hover:text-white">Request Appointment</Link>
        </div>

        
        <div>
          <h3 className="font-semibold text-white mb-2">ACADEMIES</h3>
          <ul className="space-y-1">
            <li><Link to="/concept-art" className="hover:text-white">Concept Art</Link></li>
            <li><Link to="/game-art" className="hover:text-white">Game Art</Link></li>
            <li><Link to="/vfx" className="hover:text-white">VFX</Link></li>
          </ul>
        </div>

       
        <div>
          <h3 className="font-semibold text-white mb-2">CAMPUS</h3>
          <ul className="space-y-1">
            <li><Link to="/academic-calendar" className="hover:text-white">Academic Calendar</Link></li>
            <li><Link to="/tracks" className="hover:text-white">Tracks</Link></li>
            <li><Link to="/courses" className="hover:text-white">Courses</Link></li>
            <li><Link to="/instructors" className="hover:text-white">Instructors</Link></li>
            <li><Link to="/gifts" className="hover:text-white">Gift certificates</Link></li>
          </ul>
        </div>

        
        <div>
          <h3 className="font-semibold text-white mb-2">ABOUT</h3>
          <ul className="space-y-1">
            <li><Link to="/ten" className="hover:text-white">TEN</Link></li>
            <li><Link to="/how-it-works" className="hover:text-white">How It Works</Link></li>
            <li><Link to="/alumni" className="hover:text-white">Alumni</Link></li>
            <li><Link to="/contact-us" className="hover:text-white">Contact Us</Link></li>
          </ul>
        </div>

   
        <div>
          <h3 className="font-semibold text-white mb-2">RESOURCES</h3>
          <ul className="space-y-1">
            <li><Link to="/course-guide" className="hover:text-white">Course Guide</Link></li>
            <li><Link to="/portfolio-review" className="hover:text-white">Portfolio Review</Link></li>
            <li><Link to="/tuition-aid" className="hover:text-white">Tuition Aid</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/refund" className="hover:text-white">Refund</Link></li>
            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
          </ul>
        </div>

      </div>

    
      <div className="mt-10 max-w-7xl mx-auto">
        <h3 className="font-semibold text-white mb-2">FOLLOW US</h3>
        <p className="mb-3">Subscribe to get industry news, inspiration and TEN updates in your inbox</p>
        <form className="flex items-center bg-gray-800 rounded px-3 py-2 max-w-md">
          <input
            type="email"
            placeholder="Email"
            className="bg-transparent outline-none text-gray-200 flex-grow placeholder-gray-400"
          />
          <button type="submit" className="text-gray-300 hover:text-white ml-2">→</button>
        </form>
      </div>

     
      <div className="flex justify-center space-x-4 mt-5">
        <a href="https://x.com/we_are_ten" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
        <a href="https://www.facebook.com/p/The-Entrepreneurship-Network-100063983912464/" target="_blank" rel="noopener noreferrer"><FaFacebook /></a>
        <a href="https://www.instagram.com/theentrepreneurshipnetwork/?hl=en" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
        <a href="https://www.youtube.com/@theentrepreneurshipnetwork3348" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
        <a href="https://in.linkedin.com/company/the-entrepreneurship-network" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        <a href="https://in.pinterest.com/The_Entrepreneurship_Network/" target="_blank" rel="noopener noreferrer"><FaPinterest /></a>
      </div>

    
      <div className="mt-5 border-t border-gray-700 pt-3 text-sm text-center">
        <p>© 2025 TEN ART ACADEMY. All rights reserved. Become a better artist™</p>
        <div className="mt-2 space-x-4">
          <Link to="/ten" className="underline hover:text-white">TEN</Link>
          <Link to="/privacy-policy" className="underline hover:text-white">Privacy Policy</Link>
          <Link to="/terms" className="underline hover:text-white">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
