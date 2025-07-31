import React from "react";

const testimonials = [
  {
    name: "Gabriel",
    company: "Mr. X",
    logo: "/logos/mrx.png",
    image: "/images/gabriel.jpg",
    text: `CGMA pushed me to create portfolio pieces to get a job as a Character Artist (instead of a Generalist specialized in Characters). I met talented artists that are rocking it out there while keeping in touch to share our knowledge.`,
  },
  {
    name: "Hancy",
    company: "Little Red Zombies - India",
    logo: "/logos/lrz.png",
    image: "/images/hancy.jpg",
    text: `Mentorship from CGMA has set me on a professional path by their amazing mentors. Their guidance and feedback is golden. Special thanks to my mentor Adam Skutt.`,
  },
  {
    name: "Ben",
    company: "The Mill",
    logo: "/logos/themill.png",
    image: "/images/ben.jpg",
    text: `If it were not for taking the Digital Matte painting course I would not be where I am today. I still use the techniques I learned at CGMA.`,
  },
  {
    name: "Kalpana",
    company: "Anibrain & Anibrain Interactive",
    logo: "/logos/anibrain.png",
    image: "/images/kalpana.jpg",
    text: `I enjoyed the course with Igor Staritsin. My day-to-day work has benefited from the attention to detail & constructive feedback.`,
  },
  {
    name: "Martin",
    company: "Cassagi",
    logo: "/logos/cassagi.png",
    image: "/images/martin.jpg",
    text: `CGMA helped me work with references in a unique way. During the design process, I learned many valuable insights from instructors.`,
  },
  {
    name: "Jesse",
    company: "Guru Studio",
    logo: "/logos/guru.png",
    image: "/images/jesse.jpg",
    text: `CGMA gave me the confidence and skills to build a global portfolio. It inspired me to continue learning and improving.`,
  },
  {
    name: "Omar",
    company: "Instinct Games",
    logo: "/logos/instinct.png",
    image: "/images/omar.jpg",
    text: `Learning anatomy and the technical side of texturing through CGMA helped me improve and produce high-quality 3D models.`,
  },
  {
    name: "Yuko",
    company: "Digic Pictures",
    logo: "/logos/digic.png",
    image: "/images/yuko.jpg",
    text: `CGMA gave me opportunities and exposure. Thanks to CGMA, my work was published on 80Level.`,
  },
  {
    name: "Jared",
    company: "Turtle Rock Studios",
    logo: "/logos/turtle.png",
    image: "/images/jared.jpg",
    text: `CGMA helped me meet industry professionals and learn studio techniques that pushed my craft to industry quality.`,
  },
  {
    name: "Sonja",
    company: "Massive Entertainment",
    logo: "/logos/massive.png",
    image: "/images/sonja.jpg",
    text: `CGMA offers amazing courses that are fun and taught by seasoned artists. It helped me branch out and also work in VR.`,
  },
];



export default function AlumniTestimonials() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">What Our Alumni Are Saying</h2>

        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-6 md:gap-8 w-max pb-2">
            {testimonials.map((alumnus, index) => (
              <div
                key={index}
                className="min-w-[300px] max-w-[320px] bg-white rounded-2xl p-6 text-left hover:shadow-lg transition duration-300"
              >
                <div className="flex justify-between items-center mb-4">
                  <img
                    src={alumnus.image}
                    alt={alumnus.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <img
                    src={alumnus.logo}
                    alt={`${alumnus.company} logo`}
                    className="w-16 h-auto object-contain"
                  />
                </div>
                <h3 className="font-bold text-lg">{alumnus.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{alumnus.company}</p>
                <p className="text-gray-700 text-sm">{alumnus.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
