import React from "react";

function LearnSection() {
  return (
    <section className="container-full bg-white py-16 px-5">
      <div className="max-w-[1000px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="max-w-xl">
          <p className="text-gray-500 text-sm font-medium mb-2">
            Start Learning Online
          </p>
          <h2 className="text-[25px] font-extrabold text-black leading-tight mb-6">
            Art and Design Shapes the World Around Us. Now, You Can Take Part.
          </h2>
          <ul className="list-disc list-inside space-y-3 text-gray-700 text-[13px]">
            <li>Expert training from industry professionals</li>
            <li>Collaborative virtual classroom</li>
            <li>Personalized expert feedback and live Q&A</li>
            <li>Learn at any level, anywhere</li>
            <li>Subtitles in English, Spanish, and Portuguese</li>
            <li>Lifetime access</li>
          </ul>
        </div>

        <div className="rounded-xl overflow-hidden shadow-lg w-full lg:w-[600px] aspect-video">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/MrHIGcQ2ciY"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default LearnSection;
