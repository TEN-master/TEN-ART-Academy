import React from 'react'
import kathyrn from "../../../public/images/Kathryn_Hudson.webp"

const Hudson = () => {
  return (
    <div className="bg-[#1e1e2f] flex flex-col lg:flex-row items-center justify-center min-h-screen px-6 md:px-12 lg:px-20 gap-12">
      {/* Image Section */}
      <div className="flex-shrink-0 overflow-hidden rounded-2xl shadow-lg w-full lg:w-[50%]">
        <img
          className="w-full h-auto max-h-[600px] mt-8 rounded-xl object-cover transform transition-transform duration-500 hover:scale-105"
          src={kathyrn}
          alt="Kathryn Hudson"
        />
      </div>

      {/* Text Section */}
      <div className="flex flex-col gap-6 w-full lg:w-[50%] mt-8 lg:mt-0 lg:ml-12">
        <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight text-white text-center lg:text-left">
          Quality Art Education For All
        </h2>
        <p className="text-gray-400 text-sm sm:text-base lg:text-lg leading-relaxed text-justify">
          Over a decade ago, a group of industry professionals and educators noticed that
          recent graduates, coming from top art schools, weren't actually prepared for the
          realities of the Art & Design industry. Yet without a training alternative, young
          creatives had to choose between spending a fortune on a degree or teaching themselves
          everything. CGMA was created to end this cycle once and for all through affordable,
          accessible, and relevant art education.
        </p>
      </div>
    </div>
  )
}

export default Hudson
