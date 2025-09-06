import React from 'react';

// Data for all the instructor cards
const instructorData = [
  { id: 1, name: 'Ivan Gozali', title: 'Story Artist', desc: "Ivan is a Story Artist working in the animation industry for studios including DreamWorks TV, Warner Bros. Animation, and currently at House of Cool for an unannounced Disney+ feature. He has...", gender: 'male' },
  { id: 2, name: 'Aaron Limonick', title: 'Concept Artist', desc: "Aaron Limonick has been working as a concept artist in entertainment since 2004. He has worked on feature films such as Seventh Son, R.I.P.D., Into the Storm, and Jupiter Ascending, and worked for...", gender: 'male' },
  { id: 3, name: 'Aaron Schultz', title: 'Animator', desc: 'Aaron\'s journey into animation started in middle school when I used to watch a show on the Discovery Channel called "Movie Magic." He was fascinated with behind the scenes VFX and how movies were made...', gender: 'male' },
  { id: 4, name: 'Aaron Wolford', title: 'Hard Surface Artist', desc: "Aaron is a Hard Surface Artist, currently, working at DICE LA in Los Angeles, CA. Getting his break in the video games industry at Ryzin Art where he spent 4 years growing as an artist, he has had th...", gender: 'male' },
  { id: 5, name: 'Adam Beardall', title: 'Character Artist', desc: "Adam Beardall is currently a Character Artist at id Software. He has over 5 years of professional experience in video game development. In those years he's worked on many types of games, with various ar...", gender: 'male' },
  { id: 6, name: 'Adam Swaab', title: 'Creative Director', desc: "Adam Swaab is a VFX Artist and Creative Director, working in film, television, and commercials since 2001. His work blends traditional visual fx with live-action and motion graphics. As a VFX artist, some of...", gender: 'male' },
  { id: 7, name: 'Adria Alvarado', title: 'Concept Artist | Fine Artist', desc: "Adria Alvarado, born in Trujillo, Peru, is a digital and fine artist specializing in Color Key Art. With expertise in combining traditional and digital techniques, she crafts dynamic color scripts that enhance...", gender: 'female' },
  { id: 8, name: 'Adriano Grasso', title: 'Senior Lighting Artist', desc: "Adriano Grasso is a Senior Lighting Artist with over 6 years of professional experience in the game industry. He has worked at several studios, including Behaviour Interactive, MoGi Group, and...", gender: 'male' },
  { id: 9, name: 'Adrien Paguet-Brunella', title: 'Environment Artist', desc: "Adrien Paguet-Brunella is an environment artist with a passion for creating immersive natural environments. With a background that includes working on critically acclaimed titles such as...", gender: 'male' },
  { id: 10, name: 'Ainsley Dye', title: 'Storyboard Artist', desc: 'Ainsley Dye is a Storyboard Artist who has worked for studios such as Dreamworks TV, Nickelodeon, and Disney TV. Her credits include "Trollstopia", "Madagascar: A Little Wild", "Big Nate",...', gender: 'female' },
  { id: 312, name: 'Zac Retz', title: 'Visual Development Artist', desc: "Zac is a visual development artist who has worked on films such as Tangled, Wreck-It Ralph, and Frozen.", gender: 'male' },
];

function InstructorsPage() {
  // This is the standard React way to handle clicks.
  const handleLoginClick = () => {
    console.log('Login button clicked!');
  };

  return (
    <div className="bg-gray-100" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Announcement Bar */}
      <div className="bg-black text-white text-center py-2 text-sm">
        <p>2025 | FALL REGISTRATION OPEN! Make sure to enroll <a href="#" className="underline text-pink-400">today!</a></p>
      </div>

      {/* Header & Navigation */}
      <header className="bg-[#1e1e1e] text-white sticky top-0 z-50 shadow-md">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <a href="#" className="text-2xl font-bold">CGMA</a>
            <div className="hidden md:flex items-center space-x-6 text-sm">
              <a href="#" className="hover:text-gray-300">ALL COURSES</a>
              <a href="#" className="hover:text-gray-300">ALL TRACKS</a>
              <a href="#" className="hover:text-gray-300">ACADEMIES</a>
              <a href="#" className="hover:text-gray-300">BLOG</a>
              <a href="#" className="hover:text-gray-300">GIFT CERTIFICATES</a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="hover:text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="hover:text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </button>
            <button onClick={handleLoginClick} className="bg-white text-black px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-200">
              LOG IN
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="relative h-[60vh] bg-cover bg-center" style={{ backgroundImage: "url('https://source.unsplash.com/random/1920x1080?fantasy,art')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative h-full flex flex-col justify-center items-center text-white text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">Instructors</h1>
          <p className="text-lg md:text-xl max-w-2xl">Learn from the top professionals in the world of Art & Design.</p>
        </div>
      </div>

      {/* Main Content: Instructors Grid */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructorData.map((instructor) => (
            <div key={instructor.id} className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col">
              <div className="relative">
                <img 
                  src={`https://source.unsplash.com/random/600x400?art,abstract,concept&sig=${instructor.id}`} 
                  alt={`Artwork by ${instructor.name}`} 
                  className="w-full h-48 object-cover"
                />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                  <img 
                    src={instructor.gender === 'female' ? `https://xsgames.co/randomusers/assets/avatars/female/${instructor.id % 70}.jpg` : `https://xsgames.co/randomusers/assets/avatars/male/${instructor.id % 78}.jpg`} 
                    alt={instructor.name} 
                    className="w-24 h-24 rounded-full border-4 border-white shadow-md object-cover"
                  />
                </div>
              </div>
              <div className="pt-16 p-6 flex-grow flex flex-col text-center">
                <h3 className="text-xl font-bold text-gray-900">{instructor.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{instructor.title}</p>
                <p className="text-gray-700 text-sm flex-grow">
                  {instructor.desc}
                </p>
                {/* === EDITED LINE HERE === */}
                <a href={`/instructors/${instructor.id}`} className="mt-6 w-full bg-gray-200 text-gray-800 font-semibold py-3 rounded-lg hover:bg-gray-300 transition duration-300 text-center">
                  LEARN MORE
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default InstructorsPage;
