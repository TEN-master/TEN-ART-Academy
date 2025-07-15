import React, { useRef } from "react";
import BlogCard from "../Components/BlogCard";
import Post from './Post'

const blogPosts = [
  {
    title: "All Eyes on Marvel’s Spider-Man 2 Gameplay",
    slug: "spiderman-2-gameplay",
    description:
      "Marvel Entertainment has delighted fans with the much-anticipated release of Spider-Man 2 gameplay.",
    image: "spd2.jpg",
  },
  {
    title: "Alone in the Dark: The long-awaited reboot",
    slug: "alone-in-the-dark",
    description:
      "Exciting news for fans! Alone in the Dark reboot launches soon.",
    image: "aid.jpg",
  },
  {
    title: "Marvel Unleashes a New Ultimate Universe of Comics!",
    slug: "ultimate-universe-comics",
    description:
      "Marvel’s new comic universe has arrived with powerful heroes and stories.",
    image: "mrv.jpg",
  },
];

function BlogPage() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth;
      if (direction === "left") {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <section className="bg-gray-100 min-h-screen  py-10 px-5">
        <div className="max-w-[1200px] mx-auto">
          <h1 className="text-3xl font-bold mb-6">Blog</h1>
          <div className="relative">
            {/* Scrollable container */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
            >
              {blogPosts.map((post) => (
                <div key={post.slug} className="min-w-[300px] flex-shrink-0">
                  <BlogCard post={post} />
                </div>
              ))}
            </div>

            {/* Left Button */}
            <button
              onClick={() => scroll("left")}
              className="absolute top-1/2 left-0 -translate-y-1/2 bg-gray-700 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
              aria-label="Scroll Left"
            >
              &#8592;
            </button>

            {/* Right Button */}
            <button
              onClick={() => scroll("right")}
              className="absolute top-1/2 right-0 -translate-y-1/2 bg-gray-700 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
              aria-label="Scroll Right"
            >
              &#8594;
            </button>
          </div>
        </div>
      </section>
      <section>
        <Post />
      </section>
 
    </>
  );
}

export default BlogPage;
