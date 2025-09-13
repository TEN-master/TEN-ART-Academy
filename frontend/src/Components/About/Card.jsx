import React from "react";

const CardsSection = () => {
  const cards = [
    {
      value: "130+",
      title: "Courses",
      description: "Get access to the best online courses for creatives.",
      images: [
        "https://cgma-landing-sites-production.s3.us-west-1.amazonaws.com/.../GROOM_Character_THUMBNAIL.png",
        "https://cgma-landing-sites-production.s3.us-west-1.amazonaws.com/.../extra_course_image.png",
      ],
    },
    {
      value: "200+",
      title: "Instructors",
      description: "Learn with explained by top experts in the creative sector.",
      images: [
        "https://cgma-landing-sites-production.s3.us-west-1.amazonaws.com/.../Hannah_Kang_profile.jpeg",
        "https://cgma-landing-sites-production.s3.us-west-1.amazonaws.com/.../another_instructor.jpeg",
      ],
    },
    {
      value: "20K+",
      title: "Students",
      description:
        "Share your learning experience with other students in the community.",
      images: [
        "https://cgma-landing-sites-production.s3.us-west-1.amazonaws.com/.../hancy_alumni.jpg",
        "https://cgma-landing-sites-production.s3.us-west-1.amazonaws.com/.../another_student.jpg",
      ],
    },
  ];

  return (
    <section className="py-16 bg-white text-black">
      {/* Header */}
      <div className="max-w-5xl mx-auto text-center px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Leading Provider of Online <br /> Digital Art Education
        </h2>
        <p className="mt-4 text-gray-700 text-lg sm:text-xl">
          Join Our Community of Artists, Designers, and Creative Technicians
          Making a Mark on the World.
        </p>
      </div>

      {/* Cards */}
      <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="flex flex-col items-start bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-transform duration-300 hover:scale-105 min-h-[22rem]"
          >
            {/* Value & Title */}
            <div className="text-left">
              <span className="text-3xl sm:text-4xl font-bold">
                {card.value}
              </span>
              <p className="text-gray-800 font-semibold mt-1">{card.title}</p>
            </div>

            {/* Animated Circles */}
            <div className="relative w-full overflow-hidden mt-6">
              <div className="flex gap-6 animate-bounce-card">
                {card.images.concat(card.images).map((img, i) => (
                  <div
                    key={i}
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border border-gray-300 flex-shrink-0"
                  >
                    <img
                      src={img}
                      alt={card.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <p className="mt-6 text-sm sm:text-base text-gray-700 text-center w-full">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {/* Animation CSS */}
      <style>{`
        @keyframes bounceCard {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-bounce-card {
          display: flex;
          width: max-content;
          animation: bounceCard 4s ease-in-out infinite alternate;
        }
      `}</style>
    </section>
  );
};

export default CardsSection;
