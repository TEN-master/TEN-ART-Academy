import React from "react";

function Tracks() {
  return (
    <div className="bg-white min-h-screen px-6 py-14">
      <div className="max-w-4xl mx-auto text-gray-800">
        <h1 className="text-3xl font-bold mb-4 text-black">Program Tracks</h1>
        <p className="mb-6 text-sm leading-relaxed">
          Our curated program tracks are designed to guide students step-by-step
          in building real-world skills and industry-ready portfolios.
        </p>

        <div className="space-y-4">
          <div className="bg-gray-100 rounded-lg p-5">
            <h2 className="text-xl font-semibold text-black mb-1">
              Concept Art Track
            </h2>
            <p className="text-sm">
              Master the skills needed to become a professional concept artist
              for games and films.
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <h2 className="text-xl font-semibold text-black mb-1">
              Game Art Track
            </h2>
            <p className="text-sm">
              Learn 3D modeling, texturing, and environment creation for
              next-gen games.
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <h2 className="text-xl font-semibold text-black mb-1">VFX Track</h2>
            <p className="text-sm">
              Dive into visual effects, compositing, and FX simulation workflows
              used in film and TV.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tracks;
