import React from 'react';
import '../App.css'; 

const CuratedTracks = () => {
    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12">
                {/* Left Section: Text and Button */}
                <div className="lg:w-1/2 flex flex-col items-start text-left">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                        Curated Tracks for <br className="hidden md:block" /> Your Brilliant Future
                    </h1>
                    <p className="text-base md:text-lg text-gray-300 mb-10 max-w-lg">
                        Master the ins and outs of your dream career with tracks explicitly crafted to provide quality, top-to-bottom education in the discipline you love.
                    </p>
                    <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105">
                        EXPLORE TRACKS
                    </button>
                </div>

                {/* Right Section: Course Cards Grid */}
                <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {/* Card 1: 3D Character Arts Track */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=3D+Character" alt="3D Character Arts Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">27 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">3D Character Arts Track</p>
                    </div>

                    {/* Card 2: Foundation & Design Track */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=Foundation+Design" alt="Foundation & Design Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">29 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">Foundation & Design Track</p>
                    </div>
                    
                    {/* Card 3: 2D Environment Design Track */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=2D+Environment" alt="2D Environment Design Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">24 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">2D Environment Design Track</p>
                    </div>

                    {/* ... (and so on for the rest of your cards) ... */}
                    {/* Card 4 */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=Animation+Academy" alt="Animation Academy Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">16 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">Animation Academy Track</p>
                    </div>
                    {/* Card 5 */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=Houdini+FX" alt="Houdini | FX Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">18 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">Houdini | FX Track</p>
                    </div>
                    {/* Card 6 */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=3D+Environment+Arts" alt="3D Environment Arts Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">27 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">3D Environment Arts Track</p>
                    </div>
                    {/* Card 7 */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=Visual+Storytelling" alt="Visual Storytelling & IP Development Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">25 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">Visual Storytelling & IP Development Track</p>
                    </div>
                    {/* Card 8 */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=2D+Character+Design" alt="2D Character Design Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">31 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">2D Character Design Track</p>
                    </div>
                    {/* Card 9 */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=Compositing+Lighting" alt="Compositing | Lighting Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">6 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">Compositing | Lighting Track</p>
                    </div>
                    {/* Card 10 */}
                    <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                        <img src="https://placehold.co/300x400/2d3748/ffffff?text=Character+Rigging" alt="Character Rigging Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                        <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">8 courses</span>
                        <p className="text-white text-lg font-semibold mt-auto text-center">Character Rigging Track</p>
                    </div>
                </div>
            </div>

            {/* Chatbot Widget - this should be its own component ideally */}
            <div className="fixed bottom-6 right-6 bg-gray-700 text-white p-4 rounded-lg shadow-xl max-w-xs z-50">
                <p className="text-sm">Hi, friend! How can we help you today?</p>
            </div>
        </div>
    );
};

export default CuratedTracks;