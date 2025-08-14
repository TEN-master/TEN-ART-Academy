import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function BlogDetails() {
  const { slug } = useParams(); // assuming slug is the blog ID or slug
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`http://localhost:8000/blog/api/posts/id/${slug}`); // replace with your actual API URL
        if (!response.ok) {
          throw new Error("Post not found");
        }
        const data = await response.json();
        setPost(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  if (loading) return <div className="p-10 text-center text-xl">Loading...</div>;
  if (error) return <div className="p-10 text-center text-xl">{error}</div>;

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-72 object-cover rounded-lg mb-6"
      />
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700 text-lg whitespace-pre-line">{post.description}</p>
    </div>
  );
}

export default BlogDetails;
