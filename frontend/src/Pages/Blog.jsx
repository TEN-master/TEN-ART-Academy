import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import BlogCard from "../Components/BlogCard";



function BlogPage() {
  const [blogPosts, SetBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const scrollRef = useRef(null);

  useEffect(()=>{
    axios
    .get("http://localhost:8000/blog/api/posts/")
    .then((response)=>{
      SetBlogPosts(response.data)
      setLoading(false)
    })
    .catch((error) => {
        console.error("Error fetching news:", error);
        setLoading(false);
      })

  }, [])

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
      <section className="bg-gray-100 max-h-screen  py-10 px-5">
        <div className="max-w-[screen] mx-auto">
          <h1 className="text-3xl font-bold mb-6">Blog</h1>
          <div className="relative">
            {/* Scrollable container */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
            >
              {blogPosts.map((post) => (
                <div key={post.id} className="min-w-[300px] flex-shrink-0">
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
              className="absolute top-1/2 right-0 -translate-y-1/2  bg-gray-700 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
              aria-label="Scroll Right"
            >
              &#8594;
            </button>
          </div>
        </div>
      </section>

 
    </>
  );
}

export default BlogPage;
