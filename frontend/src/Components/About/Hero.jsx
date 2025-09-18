import React, { useEffect, useState } from "react";
import image from "../../assets/background.png";

const Hero = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY * 0.5); 
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden">
      {/* Background Image */}
      <img
        src={image}
        alt="About CGMA background"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ transform: `translateY(${offset}px)` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div 
        className="relative z-10 max-w-4xl px-4"
        style={{ transform: `translateY(${offset}px)` }}
      >
        <h1 className="text-6xl md:text-8xl lg:text-7xl font-bold text-white leading-tight">
          ABOUT CGMA
        </h1>
        <p className="mt-6 text-xl md:text-2xl  text-gray-200 leading-relaxed">
          Designers create the world we live in. CGMA gives them the tools and
          skills they need to do just that.
        </p>
        <button className="px-8 py-3 mt-8 bg-white/20 text-white text-lg font-semibold rounded-full backdrop-blur-sm hover:bg-white/30 transition">
          CONTACT US
        </button>
      </div>
    </section>
  );
};

export default Hero;