import React from 'react'
import banner from '../../assets/../../../public/images/banner.webp'
import headingmg from '../../../../public/images/headingmg.svg'
import logo from '../../assets/../../../public/images/h-logo-color (1).svg'
import { PiDotsNineLight } from "react-icons/pi";
import penLogo from '../../assets/../../../public/images/imgi_8_c-logo.svg'
import concept from '../../assets/../../../public/images/headingmg.svg'
import { CiSearch } from "react-icons/ci";
import { PiShoppingCartSimple } from "react-icons/pi";


export default function ConceptArtHeader() {
  return (
    <>
      {/* Header Top */}
      <div className="w-full h-full">
        <div className="w-[100%] bg-[#F6CBC4] text-center py-4 font-bold text-[22px]">
          <span>2025 | FALL REGISTRATION OPENS SOON!</span>
        </div>

      </div>
      <div className="relative w-full  border border-gray-200  bg-cover bg-center flex justify-center flex-col items-center   " style={{ backgroundImage: `url(${banner})`, clipPath: "polygon(0 0, 100% 0, 100% 100%, 100% 89%, 0 100%)"  }} >

        <div className='w-full h-20 border-b border-gray-50 flex justify-center '>
          <div className="w-[80%] flex  ">
            <div className='w-[13%] h-full  border-r  border-gray-50 flex items-center gap-6'>
              <div className='w-[60%] cursor-pointer '>
                <img src={logo} alt="" className='w-[100%]' />
              </div>
              <div className='cursor-pointer'>
                <PiDotsNineLight className='text-white  text-[35px]' />
              </div>
            </div>

            <div className='w-[95%] flex justify-between items-center gap-7 pl-10'>
              <div className='flex  items-center'>
                {/* <PenLogo className="w-10 h-10 fill-black hover:fill-red-600 transition duration-300" /> */}
                <img src={penLogo} alt="" className='pen cursor-pointer' />

                <ul className='flex ml-6 pl-7 gap-4 text-[22px] font-semibold  '>
                  <li className='cursor-pointer text-white  hover:text-gray-300 transition'>Art Courses</li>
                  <li className='cursor-pointer text-white  hover:text-gray-300 transition'>Art Tracks</li>
                </ul>
              </div>
              <div className='w-[70%] flex justify-end gap-12 items-center'>
                <div className='cursor-pointer'>
                  <CiSearch className='text-white text-[25px]' />
                </div>
                <div className='cursor-pointer'>
                  <PiShoppingCartSimple className='text-white text-[25px]' />
                </div>
                <button className='text-white py-[10px] px-[15px] bg-[#cccccc5f] hover:bg-[#ccc] transition-all duration-200 cursor-pointer rounded-2xl'>
                  LOG In
                </button>
              </div>

            </div>

          </div>

        </div>

        <div className='pb-[480px] w-[50%] h-screen flex  justify-center items-center gap-3.5'>
          <div className='w-[80%] mt-[200px] flex justify-center items-center flex-col gap-5 py-10 '>
            <img src={concept} alt="" />
          <p className='text-white text-center text-[25px] mt-8'>Fast-track your career with personalized Concept Art and <br /> Illustration courses and industry mentorship.</p>
          <button className=' bg-[#FE5A16] py-[10px] px-[17px] rounded-3xl text-white font-semibold text-[19px] cursor-pointer ' >View Courses</button>

          </div>
        </div>

      </div>
      <div className="absolute z-50 rounded-2xl pb-2.5 left-[23%] top-[560px]  w-[70%] h-[30%] pt-4">
          <div className="relative  w-full pt-[56.25%]  h-[100%]"> {/* 16:9 ratio */}
            <iframe
              className="absolute  top-[150px] left-0 w-[80%] h-[80%] rounded-2xl"
              src="https://www.youtube.com/embed/H35cYav3xMY?controls=0&showinfo=0&rel=0&autoplay=1&loop=1&mute=1&playlist=H35cYav3xMY&modestbranding=1&vq=hd1080&hd=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

      {/* Header Bottom */}
    </>
  )
}
