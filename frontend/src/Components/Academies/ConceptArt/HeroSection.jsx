import React, { useEffect, useState } from 'react'
import '../../../../src/./App.css'
import { FaCheck } from "react-icons/fa6";
import slider1 from '../../../../public/images/slider_1.webp'
import slider2 from '../../../../public/images/slide_2.webp'
import slider3 from '../../../../public/images/slide_3.webp'
import slider4 from '../../../../public/images/slide_4.webp'
import slider5 from '../../../../public/images/slide_5.webp'
import slider6 from '../../../../public/images/slide_6.webp'

export default function HeroSection() {
  const images = [slider1, slider2, slider3, slider4, slider5, slider6];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <>
      <div className="w-full  flex justify-center px-4">
        <div className="w-full md:w-[90%] lg:w-[70%] flex flex-col md:flex-row items-center gap-6">
          
          {/* Left Content */}
          <div className="w-full md:w-1/2">
            <p className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] uppercase font-semibold leading-snug">
              Master Concept Art <br /> and Illustration Online
            </p>

            <div className="w-full mt-4 rounded-2xl bg-[#EFEFEF] p-4 space-y-3">
              <div className="flex items-center gap-2">
                <FaCheck /> <span>Expert training from industry professionals</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheck /> <span>Collaborative virtual classroom</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheck /> <span>Personalized expert feedback and live Q&A</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheck /> <span>Learn at any level, anywhere</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheck /> <span>Lifetime access</span>
              </div>
            </div>
          </div>

          {/* Right Slider */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-sm h-64 sm:h-80 md:h-96 overflow-hidden rounded-2xl">
              {images.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`Slide ${index}`}
                  className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${
                    index === current ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  )
}
