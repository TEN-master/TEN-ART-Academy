import React from 'react';
import '../App.css';

const CuratedTracks = () => {
    return (
        // Main container with flexbox and full screen height
        <div className="bg-black text-white flex h-screen">
            
            {/* Left Section: Text and Button - this part is fixed */}
            <div className="lg:w-1/2 flex flex-col items-start text-left lg:items-end lg:text-right sticky top-0 h-screen p-12">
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

            {/* Right Section: Course Cards Grid - this part will scroll */}
            <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 overflow-y-auto p-12">
                {/* Card 1: 3D Character Arts Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/-Y1aCHk6veKZEf47fO4ArdiNCzhSnGW0onXSO_HSkCA/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTUzZTMzMThhMDAwMDFkYTg2MTcvZmlsZXMvTXlfcHJvamVjdC0xX182OF8uanBn.jpg" alt="3D Character Arts Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">27 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">3D Character Arts Track</p>
                </div>

                {/* Card 2: Foundation & Design Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/bsjd7jC9pmfRfc11eOp1KNHIiSGw7Irzp9u4vaZSAJc/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTZkMjMzMThhMDAwMDFkYTg2MzIvZmlsZXMvUGF0cmlja19Kb25lc19nYWxsZXJ5XzIuanBlZw.jpeg" alt="Foundation & Design Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">29 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">Foundation & Design Track</p>
                </div>

                {/* Card 3: 2D Environment Design Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/z4pPo1jcLON-pzxSXxg3tuOeoKAzNh5LHflDkMLjMkg/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTNlYTMzMThhMDAwMDFkYTg2MDkvZmlsZXMvdGVzdDEwLnBuZw.png" alt="2D Environment Design Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">24 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">2D Environment Design Track</p>
                </div>

                {/* Card 4: Animation Academy Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/n8_XupigRtFluHpk-232azwNAXJOfTAXn-v-aSam2gY/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTVmNDMzMThhMDAwMDFkYTg2MjMvZmlsZXMvQU1BX1RyYWNrX0hlYWRlcjEwLmpwZw.jpg" alt="Animation Academy Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">16 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">Animation Academy Track</p>
                </div>
                {/* Card 5: Houdini | FX Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/JyYOpO5cocdRJRQr1BELIIWOcd5egfoceqwLz3dktl4/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTcxNTMzMThhMDAwMDFkYTg2MzcvZmlsZXMvSG91ZGluaV9GWF9UcmFja19zZWFyY2guanBlZw.jpeg" alt="Houdini | FX Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">18 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">Houdini | FX Track</p>
                </div>
                {/* Card 6: 3D Environment Arts Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/C6ZcBsYh3Xy8K91iybZvhRLiRu-ocqg-7J5ahyZnIe4/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTVhMjMzMThhMDAwMDFkYTg2MWMvZmlsZXMvamVyZW15LWh1eGxleS1qaC1jaXQtMDEuanBn.jpg" alt="3D Environment Arts Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">27 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">3D Environment Arts Track</p>
                </div>
                {/* Card 7: Visual Storytelling & IP Development Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/9p48pFbp-GSxsp0SnpG_acdoi8fQ1wHjinUgM0xJuVc/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTc0ZjMzMThhMDAwMDFkYTg2M2MvZmlsZXMvVmlzdWFsX1N0b3J5dGVsbGluZ19JUF9EZXZlbG9wbWVudF9UcmFja19zZWFyY2guanBlZw.jpeg" alt="Visual Storytelling & IP Development Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">25 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">Visual Storytelling & IP Development Track</p>
                </div>
                {/* Card 8: 2D Character Design Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/VOku1H9SWtihbwYKk2uIOKayYH5nobs_DIBXigTuKrU/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTM1MTMzMThhMDAwMDFkYTg2MDQvZmlsZXMvbWF0aGlhcy1vc2xhbmQtdGhlLWZydWl0LWdhbmdzZWFyY2guanBn.jpg" alt="2D Character Design Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">31 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">2D Character Design Track</p>
                </div>
                {/* Card 9: Compositing | Lighting Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/0ssnG-57JWv7vPqHWqzY0wrCYa4_QbrGfwk8s5A7Y1M/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTY5MjMzMThhMDAwMDFkYTg2MmQvZmlsZXMvQ29tcG9zaXRpbmdfTGlnaHRpbmdfVHJhY2tfc2VhcmNoLmpwZWc.jpeg" alt="Compositing | Lighting Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">6 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">Compositing | Lighting Track</p>
                </div>
                {/* Card 10: Character Rigging Track */}
                <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-lg p-4 flex flex-col items-center justify-center min-h-[250px] transform hover:scale-105 transition duration-300 ease-in-out">
                    <img src="https://static.sites.cgmasteracademy.com/imgproxy/k0ecBeqIBy2VVRv1Zo2YXK3AEr4PhkIFtIY08R5U_RU/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTYzZDMzMThhMDAwMDFkYTg2MjgvZmlsZXMvUGVycnlfTGVpanRlbl9nYWxsZXJ5XzMtNjQweDEwMjQxLmpwZw.jpg" alt="Character Rigging Track" className="w-full h-auto object-cover rounded-lg mb-4" />
                    <span className="absolute top-4 right-4 bg-gray-700 text-white text-xs font-semibold px-3 py-1 rounded-full">8 courses</span>
                    <p className="text-white text-lg font-semibold mt-auto text-center">Character Rigging Track</p>
                </div>
            </div>
            
        </div>
    );
};

export default CuratedTracks;
