import React, { useEffect, useState } from "react";
import RegisterSec from "../Components/AcadCalender/RegisterSec";

function AcademicCalendar() {
  const [terms, setTerms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getButtonColor = (status) => {
    switch (status) {
      case "Register Now":
        return "bg-red-600 text-white hover:bg-red-700";
      case "Registration Ended":
        return "bg-gray-200 text-black";
      case "Keep Me Posted":
        return "bg-gray-100 text-orange-500 hover:text-orange-700";
      default:
        return "bg-gray-300 text-black";
    }
  };

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  useEffect(() => {
    fetch("http://localhost:8000/calendar/api/terms/")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch terms");
        }
        return res.json();
      })
      .then((data) => {
        const formatted = data.map((term) => ({
          title: term.season,
          start: term.start_period,
          end: term.end_period,
          registration: `${formatDate(term.registration_start)} – ${formatDate(
            term.registration_end
          )}`,
          status: term.registration_status,
          image: term.banner_image,
          buttonColor: getButtonColor(term.registration_status),
        }));
        setTerms(formatted);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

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

      {loading ? (
        <p className="text-center text-gray-500">Loading terms...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <div
          id="register-now"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4 pb-20"
        >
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
      )}
    </div>
  );
}

export default AcademicCalendar;
