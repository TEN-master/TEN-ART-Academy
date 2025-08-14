import React from "react";

const ProgramTracks = () => {
  const tracks = [
    {
      id: 1,
      title: "Foundation & Design Track",
      courses: "29 courses",
      description:
        "Whatever your likely career path - be it Character Design, Environment Design, Visual...",
      image: "/images/foundation.jpg",
    },
    {
      id: 2,
      title: "2D Character Design Track",
      courses: "31 courses",
      description:
        "Our Character Design Track is designed to expertly build on those core foundational drawing...",
      image: "/images/character.jpg",
    },
    {
      id: 3,
      title: "2D Environment Design Track",
      courses: "24 courses",
      description:
        "Our Environment Design Track is designed for those wanting to pursue a career in the...",
      image: "/images/environment.jpg",
    },
    {
      id: 4,
      title: "Visual Storytelling & IP Development Track",
      courses: "25 courses",
      description:
        "Designed to equip artists with the necessary tools to become visual communicators & ultimately...",
      image: "/images/storytelling.jpg",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 bg-white">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-wide">
          PROGRAM TRACKS
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
          To establish and maintain a fulfilling career in Concept Art and
          Illustration, an artist needs to have a deep understanding of the
          field's core principles, tools/techniques & best practices – that's
          the idea behind our tracks.
        </p>
      </div>

      {/* Grid of Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {tracks.map((track) => (
          <div
            key={track.id}
            className="relative h-96 rounded-2xl overflow-hidden shadow-lg group"
          >
            {/* Background Image */}
            <img
              src={track.image}
              alt={track.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            {/* Top-Right Badge */}
            <div className="absolute top-3 right-3 bg-white text-black text-sm font-semibold px-3 py-1 rounded-full shadow">
              {track.courses}
            </div>

            {/* Bottom Text */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h3 className="text-lg font-bold">{track.title}</h3>
              <p className="text-sm mt-1">{track.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* View Tracks Button */}
      <div className="text-center mt-12">
        <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-transform duration-200 shadow-lg hover:shadow-xl hover:scale-105">
          VIEW TRACKS
        </button>
      </div>
    </div>
  );
};

export default ProgramTracks;
