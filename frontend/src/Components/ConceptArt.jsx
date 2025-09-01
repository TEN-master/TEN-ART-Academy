import React, { useState } from "react";
import { Link } from "react-router-dom";
import AppsIcon from "@mui/icons-material/Apps";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

const allCourses = [
    {
    category: "Drawing Foundation",
    title: "Absolute Beginners",
    desc: "An 8-week course for beginning artists looking to develop a strong foundation.",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/8pqU3BlQjcWGqAUcAUR8o5bRN5p_TcTTd6px9_73j2Y/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDBkZjFmMGFmMTAwMDE1MjY0YWUvZmlsZXMvMmRfQW5pbWF0aW9uX0Vzc2VudGlhbHNfaGVhZGVyLmpwZWc.webp?size=1920",
  },
  {
    category: "Drawing Foundation",
    title: "Analytical Figure Drawing",
    desc: "An 8‑week foundation course focused on analysis of the figure…",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/1DYPz1akPGYeEDvQliDVVCnJIG3Bsi3b4Vn6EqWXPpU/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDBkZTFmMGFmMTAwMDE1MjY0YWMvZmlsZXMvMkRfTW90aW9uX0dyYXBoaWNzX2luX0FmdGVyX0VmZmVjdHNfaGVhZGVyLmpwZWc.webp?size=1920",
  },

  // Character Design
  {
    category: "Character Design",
    title: "2D Animation Essentials",
    desc: "A 9‑week course where students will learn the fundamentals of character animation...",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/owo77TmiP7vkGTFwWWn9x-fCUUe6rO3uHERGk7d1tYo/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDBlMTFmMGFmMTAwMDE1MjY0YjAvZmlsZXMvM2RfZm9yXzJkX2FydGlzdHNfaGVhZGVyLmpwZWc.webp?size=1920",
  },
  {
    category: "Character Design",
    title: "3D for 2D artists",
    desc: "A 9‑week course where students will learn to integrate easy 3D techniques into their 2D concept artwork.",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/WvZMsMgZol_VuU7AeDro42iub56r2QnmHmjoq2EIBE0/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDBkYjFmMGFmMTAwMDE1MjY0YTkvZmlsZXMvQWN0aW5nX2Zvcl9WaXN1YWxfU3Rvcnl0ZWxsZXJzX2hlYWRlci5qcGVn.webp?size=1920",
  },

  // Electives
  {
    category: "Electives",
    title: "2D Motion Graphics in After Effects",
    desc: "An 8‑week course diving into visual elements and animation using After Effects.",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/j4tolb-acQvnTTxpqXOYrKPF9zRwSKORv0u4TIlhLrM/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDBkNzFmMGFmMTAwMDE1MjY0YTQvZmlsZXMvQW5hbHl0aWNhbF9GaWd1cmVfRHJhd2luZ19oZWFkZXIuanBlZw.webp?size=1920",
  },
  {
    category: "Electives",
    title: "Acting for Visual Storytellers",
    desc: "A 5‑week course where students will learn simple acting techniques to better communicate character ...",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/ZVxRjAGIXC388FXkzlLilyh56w6COPv_c1CwxdzHst8/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDBkNTFmMGFmMTAwMDE1MjY0YTIvZmlsZXMvQW5hdG9teV9PZl9DbG90aGluZ19oZWFkZXIuanBlZw.webp?size=1920",
  },

  // Environment Design
  {
    category: "Environment Design",
    title: "Intro to Environments and Backgrounds",
    desc: "An introductory class on environments and backgrounds.",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/Otp61ofAJfawXrGfTil96bqprXYMan_UGc3r0o5aJF0/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDBkNDFmMGFmMTAwMDE1MjY0YTEvZmlsZXMvQW5pbWFsX0RyYXdpbmdfaGVhZGVyLmpwZWc.webp?size=1920",
  },
  {
    category: "Environment Design",
    title: "Environment Concept Design",
    desc: "This course guides students through creation of compelling environment designs.",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/ABkYqwfiAgWDtgErRMeG33_4NA058Tur_cbhj6enTd0/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDA3YjFmMGFmMTAwMDE1MjYzZjcvZmlsZXMvYXJ0aXN0c19lc3NlbnRpYWxzX2RyYXdpbmdfcmVhbGl0eV9oZWFkZXIuanBn.webp?size=1920",
  },

  // Mentorship Courses
  {
    category: "Mentorship Courses",
    title: "Visual Development and Art Direction Mentorship",
    desc: "A 10‑week mentorship course focused on learning how art direction helps tell the story…",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/e5v5obK8WKlk-UHU0WhWVpr5nyEFoaS-FeDqx9eVOwQ/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDA5MDFmMGFmMTAwMDE1MjY0MzgvZmlsZXMvVmlzdWFsX0RldmVsb3BtZW50X2FuZF9BcnRfRGlyZWN0aW9uX01lbnRvcnNoaXBfaGVhZGVyLmpwZWc.webp?size=1920",
  },
  {
    category: "Mentorship Courses",
    title: "Manga Storytelling Mentorship",
    desc: "An 8‑week mentorship course where students learn Japanese manga storytelling workflow.",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/l2HkeOdj-c0docVpbvSCmMOh5uXsy2cbA2lajUyVATo/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDBkMTFmMGFmMTAwMDE1MjY0OWQvZmlsZXMvQmFja2dyb3VuZF9hbmRfTGF5b3V0X2Zvcl9BbmltYXRpb25faGVhZGVyLmpwZWc.webp?size=1920",
  },

  // Storytelling
  {
    category: "Storytelling",
    title: "Key Frame Illustration for Production",
    desc: "An 8‑week course covering composition, storytelling, mood, lighting & color.",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/tcC5N0jZI1mhtpd6zzGXwPZu2DO5ihgq3MJ9Rz54-iI/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82M2ZjYjIxODBmOTQ0MjAwMzFiZjMyZDUvZmlsZXMvTXktcHJvamVjdC0xLTI1LmpwZw.webp?size=1920",
  },
  {
    category: "Storytelling",
    title: "Visual Storytelling for Artists",
    desc: "An 8‑week course on developing ideas into narratives using visual storytelling.",
    img: "https://static.sites.cgmasteracademy.com/imgproxy/FzG9V_dWrpsR-ns_nlHPBCsTiuhr7Up4RVSrAf4xgC8/resize:fit:1920:0/gravity:sm/quality:75/aHR0cHM6Ly9zdGF0aWMuc2l0ZXMuY2dtYXN0ZXJhY2FkZW15LmNvbS9zaXRlcy82Mzc0Zjg2NTllNDNhNjA1MzI4N2VlYjAvY29udGVudF9lbnRyeTYzN2RjNjE3YjFjMTM1MDAwMWNkNTNlOS82MzkwNDBjYzFmMGFmMTAwMDE1MjY0OTcvZmlsZXMvQ2hhcmFjdGVyX0Rlc2lnbl9Gb3JfUHJvZHVjdGlvbl9oZWFkZXIuanBlZw.webp?size=1920",
  },
];

const categories = [
  "All",
  "Character Design",
  "Drawing Foundation",
  "Electives",
  "Environment Design",
  "Mentorship Courses",
  "Storytelling",
];

const ConceptArt = () => {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? allCourses
      : allCourses.filter((course) => course.category === active);

  // handler for Apps button (placeholder)
  const onAppsClick = () => {
    console.log("Apps button clicked!");
  };

  return (
    <div className="bg-white min-h-screen">
      {/* ✅ Navbar */}
      <nav className="bg-purple-800 text-white px-6 py-4 flex items-center justify-around">
        {/* Left Side */}
        <div>
          <div className="flex items-center space-x-6 font-semibold text-sm">
            <img
              src="https://static.sites.cgmasteracademy.com/sites/6374f8b39e43a6053287eeba/theme/images/h-logo-color.svg?1741172289"
              alt="CGMA Logo"
              className="h-6"
            />
            <button onClick={onAppsClick}>
              <AppsIcon />
            </button>
            <img
              src="https://static.sites.cgmasteracademy.com/sites/6374f8b39e43a6053287eeba/theme/images/c-logo-color.svg?1741172289"
              className="h-6"
            />
            <Link to="/" className="hover:text-gray-300">
              ART COURSES
            </Link>
            <Link to="/tracks" className="hover:text-gray-300">
              ART TRACKS
            </Link>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          <SearchIcon />
          <ShoppingCartIcon />
          <button className="bg-gray-600 hover:bg-gray-500 text-white px-4 py-1 rounded-full font-semibold text-sm">
            LOG IN
          </button>
        </div>
      </nav>

      {/* ✅ Page Content */}
      <div className="p-6">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-purple-800">
            Concept Art Academy
          </h1>
          <p className="text-gray-500 mt-2 text-sm">
            Explore curated professional courses by category
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                active === cat
                  ? "bg-purple-700 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-purple-100"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Cards */}
        {filtered.length > 0 ? (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all duration-300 border"
              >
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-purple-800">
                    {course.title}
                  </h2>
                  <p className="text-gray-600 text-sm mt-2">{course.desc}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">
            No courses available in <strong>{active}</strong>
          </p>
        )}
      </div>
    </div>
  );
};

export default ConceptArt;

