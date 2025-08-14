import React from 'react';

// Data for the course tracks. It's good practice to keep data separate from the component logic.
const tracks = [
  {
    title: "3D Character Arts Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/-Y1aCHk6veKZEf47fO4ArdiNCzhSnGW0onXSO_HSkCA/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTUzZTMzMThhMDAwMDFkYTg2MTcvZmlsZXMvTXlfcHJvamVjdC0xX182OF8uanBn.jpg",
    courses: 27
  },
  {
    title: "Foundation & Design Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/bsjd7jC9pmfRfc11eOp1KNHIiSGw7Irzp9u4vaZSAJc/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTZkMjMzMThhMDAwMDFkYTg2MzIvZmlsZXMvUGF0cmlja19Kb25lc19nYWxsZXJ5XzIuanBlZw.jpeg",
    courses: 29
  },
  {
    title: "2D Environment Design Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/z4pPo1jcLON-pzxSXxg3tuOeoKAzNh5LHflDkMLjMkg/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTNlYTMzMThhMDAwMDFkYTg2MDkvZmlsZXMvdGVzdDEwLnBuZw.png",
    courses: 24
  },
  {
    title: "Animation Academy Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/n8_XupigRtFluHpk-232azwNAXJOfTAXn-v-aSam2gY/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTVmNDMzMThhMDAwMDFkYTg2MjMvZmlsZXMvQU1BX1RyYWNrX0hlYWRlcjEwLmpwZw.jpg",
    courses: 16
  },
  {
    title: "Houdini | FX Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/JyYOpO5cocdRJRQr1BELIIWOcd5egfoceqwLz3dktl4/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTcxNTMzMThhMDAwMDFkYTg2MzcvZmlsZXMvSG91ZGluaV9GWF9UcmFja19zZWFyY2guanBlZw.jpeg",
    courses: 18
  },
  {
    title: "3D Environment Arts Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/C6ZcBsYh3Xy8K91iybZvhRLiRu-ocqg-7J5ahyZnIe4/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTVhMjMzMThhMDAwMDFkYTg2MWMvZmlsZXMvamVyZW15LWh1eGxleS1qaC1jaXQtMDEuanBn.jpg",
    courses: 27
  },
  {
    title: "Visual Storytelling & IP Development Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/9p48pFbp-GSxsp0SnpG_acdoi8fQ1wHjinUgM0xJuVc/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTc0ZjMzMThhMDAwMDFkYTg2M2MvZmlsZXMvVmlzdWFsX1N0b3J5dGVsbGluZ19JUF9EZXZlbG9wbWVudF9UcmFja19zZWFyY2guanBlZw.jpeg",
    courses: 25
  },
  {
    title: "2D Character Design Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/VOku1H9SWtihbwYKk2uIOKayYH5nobs_DIBXigTuKrU/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTM1MTMzMThhMDAwMDFkYTg2MDQvZmlsZXMvbWF0aGlhcy1vc2xhbmQtdGhlLWZydWl0LWdhbmdzZWFyY2guanBn.jpg",
    courses: 31
  },
  {
    title: "Compositing | Lighting Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/0ssnG-57JWv7vPqHWqzY0wrCYa4_QbrGfwk8s5A7Y1M/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTY5MjMzMThhMDAwMDFkYTg2MmQvZmlsZXMvQ29tcG9zaXRpbmdfTGlnaHRpbmdfVHJhY2tfc2VhcmNoLmpwZWc.jpeg",
    courses: 6
  },
  {
    title: "Character Rigging Track",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/k0ecBeqIBy2VVRv1Zo2YXK3AEr4PhkIFtIY08R5U_RU/resize:fit:0:640/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzODg3YzY2MmYyMGY2MDAwMTJkNWQ1Zi82Mzg5YTYzZDMzMThhMDAwMDFkYTg2MjgvZmlsZXMvUGVycnlfTGVpanRlbl9nYWxsZXJ5XzMtNjQweDEwMjQxLmpwZw.jpg",
    courses: 8
  }
];

// A placeholder image URL in case the primary image fails to load.
const placeholderImg = (width, height) => `https://placehold.co/${width}x${height}/000000/FFFFFF?text=Image+Not+Found`;

// Card component for reuse
const TrackCard = ({ track }) => (
  <div
    className="relative bg-gray-900 rounded-3xl overflow-hidden shadow-lg transform hover:-translate-y-2 transition-transform duration-300 ease-in-out break-inside-avoid group mb-6"
  >
    <img
      src={track.img}
      alt={track.title}
      onError={(e) => { e.currentTarget.src = placeholderImg(640, 380); }}
      className="w-full h-[380px] object-cover transition-transform duration-300 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
    <span className="absolute top-4 right-4 bg-gray-800/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
      {track.courses} courses
    </span>
    <div className="absolute bottom-0 left-0 w-full p-6">
      <p className="text-xl font-bold text-white">{track.title}</p>
    </div>
  </div>
);


const App = () => {
  // Distribute tracks into three columns for the staggered layout
  const columns = [[], [], []];
  tracks.forEach((track, index) => {
    columns[index % 3].push(track);
  });

  return (
    // Main container: Stacks vertically on mobile, switches to a row on large screens.
    <div className="bg-black text-white flex flex-col lg:flex-row min-h-screen font-sans">
      
      {/* Left Section - Becomes the top section on mobile */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 lg:p-12 lg:h-screen lg:sticky top-0">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
          Curated Tracks for <br /> Your Brilliant Future
        </h1>
        <p className="text-lg text-gray-300 mb-10 max-w-lg">
          Master the ins and outs of your dream career with tracks crafted to provide top-to-bottom education in the discipline you love.
        </p>
        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-10 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 self-start">
          EXPLORE TRACKS
        </button>
      </div>

      {/* Right Section - Scrollable 3-column Layout. */}
      <div className="w-full lg:w-1/2 lg:overflow-y-auto p-8 lg:p-12">
        {/* On large screens, use a grid with 3 columns. On smaller screens, it will stack. */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            {columns[0].map((track, index) => <TrackCard key={index} track={track} />)}
          </div>
          {/* Column 2 - Staggered with a top margin on large screens */}
          <div className="flex flex-col gap-6 lg:mt-24">
             {columns[1].map((track, index) => <TrackCard key={index} track={track} />)}
          </div>
          {/* Column 3 */}
          <div className="flex flex-col gap-6">
             {columns[2].map((track, index) => <TrackCard key={index} track={track} />)}
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default App;
