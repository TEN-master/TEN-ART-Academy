// components/GridMenu.jsx
import React from "react";
import { Link } from "react-router-dom";

const cardData = [
  {
    title: "CONCEPT ART + ILLUS",
    subtitle: "ACADEMY OF DESIGN",
    courses: "73 courses",
    image:
      "https://static.sites.cgmasteracademy.com/imgproxy/8-upklqAUTWbwg42S4jYSYiYIJ_DOiTDBVWm0MVP9sY/resize:fit:0:840/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNkNy82MzdkZTI5NjU2ZjQyZTAwMDEzYzFmOTMvZmlsZXMvQ29uY2VwdF9hcnRfc2Nob29sLnBuZw.webp",
    link: "/conceptart",
  },
  {
    title: "GAME ART",
    subtitle: "ACADEMY OF DESIGN",
    courses: "123 courses",
    image:
      "https://static.sites.cgmasteracademy.com/imgproxy/h-Igt6CiX4hQbDFCDHATOhHInB77FBEshTu_VZBCWHg/resize:fit:0:840/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNkNy82MzdkZTM2ZjU2ZjQyZTAwMDEzYzFmYTQvZmlsZXMvR2FtZS1BcnQtU2Nob29sX2hlYWRlcjIuNi5wbmc.webp",
    link: "/game-art",
  },
  {
    title: "VFX",
    subtitle: "ACADEMY OF DESIGN",
    courses: "12 courses",
    image:
      "https://static.sites.cgmasteracademy.com/imgproxy/alIN3e7hSzyK6LmAOflEBpV6XuAkN50jDZ_dSKKmk4o/resize:fit:0:840/gravity:sm/quality:85/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNkNy82MzdkZTMyYTU2ZjQyZTAwMDEzYzFmOWMvZmlsZXMvVmlydHVhbF9wcm9kdWN0aW9uX2Vzc2VudGlhbHMyLnBuZw.webp",
    link: "/VFX",
  },
];

// export default function GridMenu({ visible }) {
//   if (!visible) return null;

//   return (
//     <div className="min-h-screen bg-black text-white p-10">
//       <h1 className="text-4xl font-bold text-center mb-10">Academies</h1>
//       <div className="flex flex-col md:flex-row justify-center items-center gap-6">
//         {cardData.map((card, index) => (
//           <Link to={card.link} key={index}>
//             <div
//               className="relative w-72 h-[400px] rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300 cursor-pointer"
//               style={{
//                 backgroundImage: `url(${card.image})`,
//                 backgroundSize: "cover",
//                 backgroundPosition: "center",
//               }}
//             >
//               {/* Top-right course count */}
//               <div className="absolute top-3 right-3 bg-black bg-opacity-60 px-2 py-1 text-xs rounded-md">
//                 {card.courses}
//               </div>

//               {/* Bottom content */}
//               <div className="absolute bottom-0 w-full bg-gradient-to-t from-black via-transparent to-transparent p-4">
//                 <h2 className="text-xl font-bold">{card.title}</h2>
//                 <p className="text-sm text-gray-300">{card.subtitle}</p>
//               </div>
//             </div>
//           </Link>
//         ))}
//       </div>

//       {/* View All Courses Button */}
//       <div className="text-center mt-10">
//         <button className="px-6 py-2 text-sm font-semibold rounded-full bg-gray-700 hover:bg-gray-600">
//           VIEW ALL COURSES
//         </button>
//       </div>
//     </div>
//   );
// }

export default function GridMenu({ visible, onClose }) {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-95 text-white p-10 overflow-y-auto">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-5 left-5 text-white text-2xl"
      >
        ✕
      </button>

      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-10">Academies</h1>

      {/* Cards */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-6">
        {cardData.map((card, index) => (
          <Link to={card.link} key={index}>
            <div
              className="relative w-72 h-[400px] rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300 cursor-pointer"
              style={{
                backgroundImage: `url(${card.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute top-3 right-3 bg-black bg-opacity-60 px-2 py-1 text-xs rounded-md">
                {card.courses}
              </div>

              <div className="absolute bottom-0 w-full bg-gradient-to-t from-black via-transparent to-transparent p-4">
                <h2 className="text-xl font-bold">{card.title}</h2>
                <p className="text-sm text-gray-300">{card.subtitle}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-10">
        <button className="px-6 py-2 text-sm font-semibold rounded-full bg-gray-700 hover:bg-gray-600">
          VIEW ALL COURSES
        </button>
      </div>
    </div>
  );
}




