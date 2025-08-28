import React, { useEffect, useState } from 'react'
import Header from './ConcetArtHeader'
import '../../App.css'
import { FaCheck } from "react-icons/fa6";
import slider1 from '../../../public/images/slider_1.webp'
import slider2 from '../../../public/images/slide_2.webp'
import slider3 from '../../../public/images/slide_3.webp'
import slider4 from '../../../public/images/slide_4.webp'
import slider5 from '../../../public/images/slide_5.webp'
import slider6 from '../../../public/images/slide_6.webp'

export default function ConceptArtAbout() {

  const images = [
    slider1,
    slider2,
    slider3,
    slider4,
    slider5,
    slider6
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2000); // change every 2 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <>
     
      <div className='w-full  h-[500px] mt-[330px] flex justify-center'>
        <div className='w-[70%] h-[500px] pb-3 flex justify-evenly '>
          <div className='w-[45%]  '>
            <p className='text-[48px] uppercase font-semibold'>Master Concept Art  and Illustration <br /> Online</p>
            <div className='w-full  pt-3.5 rounded-2xl  bg-[#EFEFEF] leading-[2rem] '>
              <div className='flex items-center pl-4 gap-2.5'>
                <FaCheck />Expert training from industry professionals <br />
              </div>
              <div className='flex items-center pl-4 gap-2.5'>
                <FaCheck /> Collaborative virtual classroom <br />
              </div>

              <div className='flex items-center pl-4 gap-2.5'>
                <FaCheck /> Personalized expert feedback and live Q&A <br />
              </div>
              <div className='flex items-center pl-4 gap-2.5'>
                <FaCheck /> Learn at any level, anywhere <br />
              </div>
              <div className='flex items-center pl-4 gap-2.5'>
                <FaCheck /> Learn at any level, anywhere <br />
              </div>
              <div className='flex items-center pl-4 gap-2.5'>
                <FaCheck /> Lifetime access
              </div>
            </div>
          </div>

          <div className='w-[30%] h-[400px] flex justify-center  '>
            <div className="relative    h-[380px] w-full overflow-hidden">
              {images.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`Slide ${index}`}
                  className={`absolute inset-0 w-full h-[380px] object-contain  transition-opacity duration-1000 ${index === current
                      ? "opacity-100 block"
                      : "opacity-0 hidden"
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
