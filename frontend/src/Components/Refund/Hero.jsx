import React, { useEffect, useState } from "react";
import bgImage from "../../assets/refund.webp"; // adjust path

const Hero = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;
      const progress = Math.min(scrollY / heroHeight, 1);

      setOffset(progress * 150); 
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="sticky top-0 h-screen w-full overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full text-center">
        <h1
          className="text-white font-bold leading-tight text-5xl sm:text-6xl md:text-7xl transition-transform duration-200"
          style={{
            transform: `translateY(-${offset}px)`,
          }}
        >
          Refunds & Transfer <br /> Policies
        </h1>
      </div>
    </header>
  );
};

export default Hero;
