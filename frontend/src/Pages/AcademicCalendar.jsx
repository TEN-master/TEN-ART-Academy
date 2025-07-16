import React from "react";
import RegisterSec from "../Components/AcadCalender/RegisterSec";
const terms = [
  {
    title: "Winter",
    start: "3rd week of January",
    end: "2nd week of April",
    registration: "Oct 09, 2024 – Jan 27, 2025",
    status: "Registration Ended",
    image: "/images/winter.jpg",
    buttonColor: "bg-gray-200 text-black",
  },
  {
    title: "Spring",
    start: "2nd week of April",
    end: "1st week of July",
    registration: "Jan 30, 2025 – Apr 2, 2025",
    status: "Registration Ended",
    image: "/images/spring.jpg",
    buttonColor: "bg-gray-200 text-black",
  },
  {
    title: "Summer",
    start: "2nd week of July",
    end: "1st week of October",
    registration: "Apr 23, 2025 – Jul 21, 2025",
    status: "Register Now",
    image: "/images/summer.jpg",
    buttonColor: "bg-red-600 text-white hover:bg-red-700",
  },
  {
    title: "Fall",
    start: "1st week of October",
    end: "5th week of December",
    registration: "Jul 28, 2025 – Oct 13, 2025",
    status: "Keep Me Posted",
    image: "/images/fall.jpg",
    buttonColor: "bg-gray-100 text-orange-500 hover:text-orange-700",
  },
];

function AcademicCalendar() {
  return (
    <div className="bg-white text-black min-h-screen">
      <RegisterSec />

      <div className="max-w-3xl mx-auto text-center px-4 mt-12 mb-10">
        <p className="text-[15px] text-gray-700 leading-relaxed">
          TEN Art academic year consists of four, 12-week terms. Courses run
          from 6–10 weeks depending on the instructors’ schedules and
          availability, so be sure to check the course page during registration
          for the most updated, accurate start dates. If you have any questions,
          feel free to contact us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4 pb-20">
        {terms.map((term, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 shadow rounded-lg overflow-hidden hover:shadow-md transition"
          >
            <img
              src={term.image}
              alt={term.title}
              className="w-full h-32 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{term.title}</h3>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Starts:</strong> {term.start}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Ends:</strong> {term.end}
              </p>
              <p className="text-[13px] mt-1 text-gray-600">
                <strong>Registration:</strong> <br /> {term.registration}
              </p>
            </div>
            <div className="px-4 pb-4">
              <button
                className={`w-full text-sm py-2 mt-2 rounded-md ${term.buttonColor}`}
              >
                {term.status}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AcademicCalendar;
