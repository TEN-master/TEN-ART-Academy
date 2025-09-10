import React from 'react';
import { Link } from 'react-router-dom';
import GiftCardSelector from './GiftCardSelector';
import GiftCertificatesText from './GiftCertificatesText';

// You can use an icon library like 'react-icons' for the chat icon
// import { BsChatFill } from 'react-icons/bs';

function GiftCertificates() {
  return (
    <>
   
    <div className="relative w-full h-screen overflow-hidden mb-2">
      {/* Background Image */}
      <img
        className="object-cover w-full h-full"
        src="https://static.sites.cgmasteracademy.com/imgproxy/ouoMMPpvs71914gigMPkkhd73oCHWndrZj8wUC0uy4U/resize:fit:1400:0/gravity:sm/quality:75/czM6Ly9jZ21hLWxhbmRpbmctc2l0ZXMtcHJvZHVjdGlvbi9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvYXNzZXRzLzY1ODA5ZTc0YjFlM2QxMDAwYzU3MDI0Zi9kZXZpbi1sYXctc25ha2UtbGFkeTItbmV3LWNvbG9yLmpwZw.webp?size=1400"  
        alt="A Snake"
      />

      {/* Overlay for text and button */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center text-white bg-black/40">
        
          <h1 className="mb-5 text-6xl font-bold tracking-wider uppercase leading-20 ">
          Unlock the Gift of <br/> Learning
        </h1>
        {/* Subtitle Paragraph */}
        <p className="max-w-4xl mb-8 text-2xl   leading-relaxed">
         Empower someone's artistic journey in Art, Games, & VFX with our flexible gift certificates.
          </p>
         <Link to="/courses">
          <button className=" button brand  px-8 py-2 text-lg font-semibold uppercase transition-colors duration-300 rounded-3xl border  bg-[#F02D00] hover:bg-red-500">
            VIEW ALL COURSES
        </button>
        </Link>


      </div>
    </div>
     <div>
        <GiftCertificatesText/>
        <GiftCardSelector/>
      </div>
      </>
  );
}

export default GiftCertificates;