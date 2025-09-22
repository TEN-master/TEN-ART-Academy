import React from 'react'
import {Link} from 'react-router-dom'


const FaqHero = () => {
  return (
    <header className="relative w-full h-64 md:h-80 lg:h-120 my-10 overflow-hidden">
      {/* Background Image */}
      <img
        src="/images/img.webp"  
        alt="FAQHeader"
        className="w-full h-full object-cover"
      />

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/40 flex flex-col gap-6 items-center justify-center">
        <h1 className="text-3xl  tracking-widest md:text-4xl lg:text-6xl font-bold text-white text-center">
          CGMA FAQS
        </h1>
        <p className='text-base  tracking-widest md:text-base lg:text-base font-semibold text-white text-center'>Feel confident in your education</p>
        <Link to="/contact">
          <button className="bg-orange-600 text-white md:text-xs lg:text-sm font-semibold px-3 sm:px-4 py-1 rounded-full hover:bg-orange-800 transition">
            CONTACT US
          </button>
        </Link>
      </div>
    </header>
  );
};

export default FaqHero;

