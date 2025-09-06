// Deprecated: This file has been replaced by Fetcher.jsx or HorizontalFetcher.jsx and can be deleted.
import React, { useEffect, useState } from "react";
import Carousel from "./FeaturedCarousel";
import axios from "axios";

function FeaturedFetcher() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios.get("http://localhost:8000/blog/api/posts/")
      .then(res => {
        const shuffled = [...res.data].sort(() => 0.5 - Math.random());
        setFeatured(shuffled.slice(0, 5));
      })
      .catch(() => setError("Failed to fetch blogs"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-10">Loading blogs...</div>;
  if (error) return <div className="text-center py-10 text-red-500">{error}</div>;
  return <Carousel blogs={featured} />;
}

export default FeaturedFetcher;
