import React from "react";
import { Link } from "react-router-dom";

function BlogCard({ post }) {
  return (
    <div className="max-w-[1220px] rounded-xl overflow-hidden group transition-transform duration-300">
      <div className="relative h-[410px] overflow-hidden ">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover rounded-xl transform group-hover:scale-105 transition duration-500 ease-in-out"
        />

        <div className="absolute bottom-0 left-0 w-full p-5 bg-gradient-to-t from-black via-black/40 to-transparent rounded-b-xl">
          <h3 className="text-white text-xl font-bold mb-2">{post.title}</h3>
          <p className="text-white text-sm line-clamp-2">{post.description}</p>
          <Link
            to={`/blog/${post.slug}`}
            className="inline-block mt-3 bg-red-600 text-white px-4 py-2 rounded-full text-sm hover:bg-red-700 transition"
          >
            READ MORE
          </Link>
        </div>
      </div>
    </div>
  );
}

export default BlogCard;
