import React from "react";

function Courses() {
  return (
    <div className="bg-white min-h-screen px-6 py-14">
      <div className="max-w-5xl mx-auto text-gray-800">
        <h1 className="text-3xl font-bold mb-4 text-black">Our Courses</h1>
        <p className="mb-6 text-sm leading-relaxed">
          Explore our industry-focused art and design courses taught by
          experienced professionals. Each course is designed to help you build
          your portfolio and master your craft.
        </p>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Intro to Digital Painting",
              desc: "Learn the fundamentals of digital art, including brushwork, color theory, and lighting.",
            },
            {
              title: "Character Design",
              desc: "Design memorable characters with strong silhouettes, expression, and story.",
            },
            {
              title: "3D Modeling for Games",
              desc: "Create game-ready models and assets using industry tools like Blender or Maya.",
            },
            {
              title: "Visual Storytelling",
              desc: "Learn how to visually communicate ideas through mood, composition, and cinematography.",
            },
            {
              title: "Environment Design",
              desc: "Design immersive environments for games and film, from sketch to final render.",
            },
            {
              title: "VFX & Compositing",
              desc: "Explore the magic of special effects using industry-standard tools like After Effects and Houdini.",
            },
          ].map((course, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-lg shadow-sm p-5 hover:shadow-md transition"
            >
              <h3 className="text-lg font-semibold text-black mb-2">
                {course.title}
              </h3>
              <p className="text-sm">{course.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;
