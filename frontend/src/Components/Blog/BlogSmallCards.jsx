import React from "react";
import { useNavigate } from "react-router-dom";

function BlogSmallCards({ id, title, description, imageUrl }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/blog/${id}`);
  };

  return (
    <div onClick={handleClick}>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer h-[350px] flex flex-col">
        <div className="w-full h-[240px] bg-gray-200 overflow-hidden">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt="blog"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">
              No Image
            </div>
          )}
        </div>
        <div className="p-4 flex-grow">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 mb-1">{title}</h3>
          <p className="text-gray-700 text-sm line-clamp-3">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default BlogSmallCards;
