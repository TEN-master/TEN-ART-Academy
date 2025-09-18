import React, { useRef } from "react";
import { Link } from "react-router-dom";

function FeaturedCarousel({ blogs }) {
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

  if (!blogs || blogs.length === 0) return null;

  return (
    <div className="relative mb-8">
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {blogs.map((blog) => (
          <div key={blog.id} className="min-w-[800px] max-w-[1100px] w-full flex-shrink-0 rounded-xl overflow-hidden group transition-transform duration-300">
            <div className="relative h-[650px] overflow-hidden">
              <img
                src={blog.image || ""}
                alt={blog.description || blog.title}
                className="w-full h-full object-cover rounded-xl transform group-hover:scale-105 transition duration-500 ease-in-out"
              />
              <div className="absolute inset-0 flex items-end">
                {/* Background overlay for content */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent rounded-xl z-0"></div>
                <div className="pl-3 pb-10 w-2/3 flex flex-col justify-end relative z-10">
                  <h3 className="text-white text-3xl font-bold mb-4 leading-tight text-left">{blog.title || blog.description}</h3>
                  <p className="text-white text-lg line-clamp-3 mb-4 text-left" style={{display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '3.6em', maxHeight: '3.6em'}}>
                    {(() => {
                      const text = blog.description || blog.content || "";
                      const words = text.split(/\s+/).slice(0, 80).join(" ");
                      return words + (text.split(/\s+/).length > 80 ? "..." : "");
                    })()}
                  </p>
                  
                  <Link
                    to={`/blog/${blog.id}`} className="w-max-[100px]"
                  >
                    <div className="inline-block mt-4 bg-red-600 text-white px-2 py-2 rounded-full text-sm font-bold hover:bg-red-700 transition shadow-md">
                       READ MORE
                    </div>
                   
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={() => scroll("left")}
        className="absolute top-1/2 left-0 -translate-y-1/2 bg-gray-700 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
        aria-label="Scroll Left"
      >
        &#8592;
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute top-1/2 right-0 -translate-y-1/2 bg-gray-700 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
        aria-label="Scroll Right"
      >
        &#8594;
      </button>
    </div>
  );
}

export default FeaturedCarousel;
