import React from 'react'

export default function Hero() {
  return (
    <section className="relative w-full h-full   text-white overflow-hidden pt-24 pb-10">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        src="./src/assets/vdo.mp4" 
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#3b4a56] via-[#3b4a56]/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        
        {/* Inner Box */}
        <div className="relative bg-black/70 w-full max-w-5xl h-[220px] md:h-[420px] rounded-xl flex flex-col md:flex-row items-center justify-center p-6">
          {/* Inner video background */}
          <video
            className="absolute inset-0 w-full h-full object-cover rounded-xl opacity-40"
            src="./src/assets/vdo.mp4" 
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="relative z-10">
             <img src="https://static.sites.cgmasteracademy.com/sites/6374f8c39e43a6053287eebf/theme/images/school/vfx-wordmark.svg?1741171860" alt="vfx" />
            
          </div>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg text-gray-200 max-w-md md:max-w-2xl mt-6 p-4">
          Delivering industry-level training and mentorship so you can
          enter the world of VFX with confidence
        </p>

        {/* Button */}
        <button className="mt-6 bg-gray-400 text-gray-900 font-semibold px-5 sm:px-6 py-2 rounded-full hover:bg-gray-200 transition">
          VIEW COURSES
        </button>
        
        {/* Vertical Line (optional design element) */}
        {/* <div className="hidden md:block absolute left-1/2 bottom-0 h-8 border-l border-gray-500/80"></div> */}
      </div>
    </section>
  );
}
