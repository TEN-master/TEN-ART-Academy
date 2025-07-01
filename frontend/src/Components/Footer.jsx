import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
  
        <div>
          <h2 className="text-xl font-bold mb-3">TEN ART ACADEMY</h2>
          <p className="mb-2">00000000</p>
          <a href="#" className="underline">Request Appointment</a>
        </div>

       
        <div>
          <h3 className="font-semibold mb-2">ACADEMIES</h3>
          <ul>
            <li>Concept Art</li>
            <li>Game Art</li>
            <li>VFX</li>
          </ul>
        </div>

 
        <div>
          <h3 className="font-semibold mb-2">CAMPUS</h3>
          <ul>
            <li>Academic Calendar</li>
            <li>Tracks</li>
            <li>Courses</li>
            <li>Instructors</li>
            <li>Gift Certificates</li>
          </ul>
        </div>

     
        <div>
          <h3 className="font-semibold mb-2">RESOURCES</h3>
          <ul>
            <li>Course Guide</li>
            <li>Portfolio Review</li>
            <li>Tuition Aid</li>
            <li>FAQ</li>
            <li>Refund</li>
            <li>Blog</li>
          </ul>
        </div>
      </div>

  
      <div className="mt-10 border-t border-gray-700 pt-5 text-sm text-center">
        <p>© 2025 TEN. All rights reserved. Become a better artist™</p>
        <div className="flex justify-center space-x-4 mt-3">
         
          <span>🐦</span>
          <span>📘</span>
          <span>📸</span>
          <span>▶️</span>
          <span>🔗</span>
          <span>📌</span>
        </div>
        <div className="mt-3 space-x-4">
          <a href="#" className="underline">TEN</a>
          <a href="#" className="underline">Privacy Policy</a>
          <a href="#" className="underline">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
