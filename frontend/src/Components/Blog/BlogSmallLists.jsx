import React, { useState, useEffect } from "react";
import BlogSmallCards from "./BlogSmallCards";
import axios from "axios";


function BlogSmallLists() {
  const blogsPerPage = 9;
  const [currentPage, setCurrentPage] = useState(1);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get("http://localhost:8000/blog/api/posts/");
        setBlogs(response.data);
      } catch (err) {
        setError("Failed to fetch blogs");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const totalPages = Math.ceil(blogs.length / blogsPerPage);
  const currentBlogs = blogs.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
  );

  const generatePageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="p-10 max-w-screen-xl mx-auto">
      {/* Blog Grid */}
      {loading ? (
        <div className="text-center py-10">Loading blogs...</div>
      ) : error ? (
        <div className="text-center py-10 text-red-500">{error}</div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-6 place-items-center">
            {currentBlogs.map((blog) => (
              <BlogSmallCards
                key={blog.id}
                id={blog.id}
                title={blog.title}
                description={blog.description || "No Description"}
                imageUrl={blog.image || blog.imageUrl || ""}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="text-gray-400 px-2 py-1 rounded-full"
            >
              &lt;
            </button>

            {generatePageNumbers().map((page, idx) => (
              <button
                key={idx}
                onClick={() => page !== "..." && setCurrentPage(page)}
                className={`px-3 py-1 rounded-full ${
                  currentPage === page
                    ? "bg-red-600 text-white font-bold"
                    : "text-black hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="text-gray-400 px-2 py-1 rounded-full"
            >
              &gt;
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default BlogSmallLists;
