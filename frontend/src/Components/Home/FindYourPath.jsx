import React from "react";
import { useNavigate } from "react-router-dom";
const categories = [
  {
    title: "CONCEPT ART + ILLUS",
    image: "/images/concept-art.jpg",
    path:'/concept-art'
  },
  {
    title: "GAME ART",
    image: "/images/game-art.jpg",
    path: '/game-art'
  },
  {
    title: "VFX",
    image: "/images/vfx.jpg",
    path: '/vfx'
  },
  {
    title: "UPCOMING",
    image: "",
    icons: ["🎵", "🎥", "🎮", "🗺️", "📸"],
  },
];

const FindYourPath = () => {

  let navigate = useNavigate()

  return (
    <div className="bg-gray-900 text-white py-12 px-4 text-center">
      <h2 className="text-4xl font-bold mb-2">Find Your Path</h2>
      <p className="text-gray-400 mb-10">
        One Campus. Three Industries. Endless Possibilities.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {categories.map((cat, index) => (
          
          <div
            key={index}
            onClick={() => cat.path && navigate(cat.path)}
            className="relative group rounded-xl overflow-hidden transition-transform duration-300 hover:scale-105 cursor-pointer"
            style={{
              backgroundImage: cat.image ? `url(${cat.image})` : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundColor: cat.image ? undefined : "#1f2937",
              minHeight: "300px",
            }}
          >
            {/* Centered icons for UPCOMING */}
            {!cat.image && (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <div className="flex gap-2 text-2xl">
                  {cat.icons && cat.icons.map((icon, i) => <span key={i}>{icon}</span>)}
                </div>
                <p className="mt-2">{cat.title}</p>
              </div>
            )}

            {/* Bottom-aligned text for image cards */}
            {cat.image && (
              <div className="absolute bottom-0 left-0 w-full text-center px-4 py-4 bg-gradient-to-t from-black/60 to-transparent">
                <h3 className="text-2xl font-bold tracking-wide drop-shadow-md">{cat.title}</h3>
                <p className="text-sm mt-1 drop-shadow-sm">ACADEMY OF DESIGN</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindYourPath;
