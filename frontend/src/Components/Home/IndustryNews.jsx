import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const IndustryNews = () => {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8000/blog/api/posts/")
      .then((response) => {
        setNewsList(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching news:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-6">Loading news...</div>;
  }

  // Return nothing if newsList is empty or undefined
  if (!newsList || newsList.length === 0) {
    return <div className="p-6">No news available.</div>;
  }

  const featuredNews = newsList[0];
  const rightSideNews = newsList.slice(1, 5); 

  return (
    <section className="bg-white px-6 py-12 md:px-16 lg:px-36">
      <h2 className="text-4xl font-bold mb-2 py-6">Industry News</h2>
      <p className="text-gray-600 mb-6 max-w-xl">
        Read how today’s innovators are using Art and Design to create a better, brighter world.
      </p>

      {/* Desktop view */}
      <div className="hidden md:grid md:grid-cols-2 gap-6">
      {/* Left Featured */}
      <div className="relative group h-92">
        <Link to={`/blog/${featuredNews.id}`}>
          <img
            src={featuredNews.image || "https://source.unsplash.com/random/800x600"}
            alt="Featured"
            className="w-full h-full object-cover rounded-xl shadow group-hover:opacity-90 transition aspect-square"
          />

          {/* Black gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent rounded-xl"></div>

          <h3 className="absolute bottom-4 left-4 text-white text-xl font-semibold bg-opacity-60 p-2 rounded-md max-w-md z-10">
            {featuredNews.title}
          </h3>
        </Link>
      </div>


      {/* Right side cards */}
      <div className="flex flex-col gap-4">
        {rightSideNews.map((news) => (
          <Link to={`/blog/${news.id}`} key={news.id}>
            <div className="flex gap-4 items-center hover:bg-gray-100 p-2 rounded-md transition shadow">
              <img
                src={news.image || "https://source.unsplash.com/random/100x80"}
                alt="news-thumb"
                className="w-20 h-16 object-cover rounded-md"
              />
              <p className="text-sm font-medium text-gray-800">{news.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>


      {/* Mobile horizontal scroll view */}
      <div className="md:hidden flex overflow-x-auto gap-4 mt-6 pb-4 scrollbar-hide">
        {newsList.map((news) => (
          <Link
            to={`/blog/${news.id}`}
            key={news.id}
            className="min-w-[250px] max-w-[250px] bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition"
          >
            <img
              src={news.image || "https://source.unsplash.com/random/400x300"}
              alt="news"
              className="w-full h-40 object-cover rounded-t-lg"
            />
            <div className="p-3">
              <p className="text-sm font-semibold text-gray-800">{news.title}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link to="/blog">
          <button className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition">
            VIEW ALL NEWS
          </button>
        </Link>
      </div>
    </section>
  );
};

export default IndustryNews;
