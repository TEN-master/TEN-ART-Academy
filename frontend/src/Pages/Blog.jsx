import React from "react";
import BlogSmallLists from "../Components/Blog/BlogSmallLists";
import FeaturedFetcher from "../Components/Blog/FeaturedFetcher";
import { Link } from "react-router-dom";

function BlogPage() {
  return (
    <section className="bg-gray-100 min-h-screen py-10 px-5 relative">
      <div className="max-w-[screen] mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Blog</h1>
        </div>
        <FeaturedFetcher />
        <BlogSmallLists />
        {/* Floating Action Button */}
        <Link
          to="/blog/new"
          className="fixed bottom-8 right-8 z-50 flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-lg text-lg font-bold shadow-lg hover:bg-green-700 transition"
          title="Post New Blog"
        >
          New
        </Link>
      </div>
    </section>
  );
}

export default BlogPage;