import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null); // ✅ ek hi state rakhi
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [recommend, setRecommend] = useState([]);

  useEffect(() => {
    setLoading(true);
    setError(null);

    // Current blog fetch
    axios
      .get(`http://localhost:8000/blog/api/posts/id/${id}/`)
      .then((res) => {
        setBlog(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Post Not Found!");
        setLoading(false);
      });

    // Recommended blogs fetch
    axios.get("http://localhost:8000/blog/api/posts/").then((res) => {
      const others = res.data.filter((b) => String(b.id) !== String(id));
      // Shuffle
      for (let i = others.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [others[i], others[j]] = [others[j], others[i]];
      }
      setRecommend(others.slice(0, 3));
    });
  }, [id]);

  if (loading)
    return <div className="text-center text-xl mt-10">Loading...</div>;

  if (error)
    return (
      <div className="text-center text-xl mt-10 text-red-500">{error}</div>
    );

  if (!blog) return null;

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-4xl font-bold mb-4">
        {blog.title || blog.description}
      </h1>

      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title || "Blog"}
          className="mx-auto max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-xl mb-10 border-2 border-gray-200 shadow-lg"
        />
      )}

      <p className="text-gray-700 text-lg whitespace-pre-line">
        {blog.content || blog.description}
      </p>

      {/* Recommended Blogs Section */}
      {recommend.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Recommended Blogs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommend.map((b) => (
              <Link
                key={b.id}
                to={`/blog/${b.id}`}
                className="block bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
              >
                {b.image ? (
                  <img
                    src={b.image}
                    alt={b.title || b.description}
                    className="w-full h-40 object-cover"
                  />
                ) : (
                  <div className="w-full h-40 flex items-center justify-center bg-gray-200 text-gray-500 text-sm">
                    No Image
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-lg font-bold mb-2 line-clamp-2">
                    {b.title || b.description}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {b.description || b.content?.slice(0, 100)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default BlogDetails;
