import React, { useState } from "react";

function NewBlog() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (image) formData.append("image", image);
    if (hashtags) formData.append("hashtags", hashtags);
    try {
      await axios.post("http://localhost:8000/blog/api/posts/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setSuccess("Blog posted successfully!");
      setTitle("");
      setDescription("");
      setImage(null);
      setHashtags("");
    } catch (err) {
      setError("Failed to post blog. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center py-10 px-2"
      style={{
        backgroundImage: "url('/images/backgroundimgac.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
  <div className="p-8 w-full max-w-xl relative">
        <div className="flex justify-center mb-4">
          {/* 3D Illustration SVG */}
          <svg width="100" height="100" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="60" cy="100" rx="40" ry="10" fill="#e0e7ff"/>
            <rect x="30" y="30" width="60" height="50" rx="12" fill="#6366f1"/>
            <rect x="40" y="40" width="40" height="30" rx="6" fill="#a5b4fc"/>
            <rect x="50" y="50" width="20" height="10" rx="3" fill="#fff"/>
            <circle cx="60" cy="60" r="6" fill="#fbbf24"/>
            <rect x="55" y="80" width="10" height="10" rx="2" fill="#818cf8"/>
          </svg>
        </div>
        <h2 className="text-3xl font-extrabold text-center text-blue-700 mb-8 tracking-tight drop-shadow">Post a New Blog</h2>
        <form onSubmit={handleSubmit} className="space-y-7">
          <div className="relative">
            <span className="block text-gray-700 font-semibold mb-1 ml-1">Title</span>
            <input
              type="text"
              id="title"
              className="w-full border-2 border-blue-200 bg-white/60 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Title"
            />
          </div>
          <div className="relative">
            <span className="block text-gray-700 font-semibold mb-1 ml-1">Hashtags</span>
            <input
              type="text"
              id="hashtags"
              className="w-full border-2 border-blue-200 bg-white/60 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition"
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
              placeholder="#art, #painting, #digitalart"
            />
            <p className="text-xs text-gray-400 mt-1 ml-1">Separate hashtags with commas. <span className="text-blue-600">#art, #painting, #digitalart</span></p>
          </div>
          <div className="relative">
            <span className="block text-gray-700 font-semibold mb-1 ml-1">Image</span>
            <input
              type="file"
              id="image"
              accept="image/*"
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </div>
          <div className="relative">
            <span className="block text-gray-700 font-semibold mb-1 ml-1">Content</span>
            <textarea
              id="description"
              className="w-full border-2 border-blue-200 bg-white/60 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition min-h-[120px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="Content"
            />
          </div>
          <div className="flex justify-end items-end mt-8">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:from-blue-700 hover:to-indigo-600 transition text-lg tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? "Posting..." : "Submit"}
            </button>
          </div>
          {success && <div className="text-green-600 font-semibold mt-2 text-center">{success}</div>}
          {error && <div className="text-red-600 font-semibold mt-2 text-center">{error}</div>}
        </form>
      </div>
    </div>
  );
}

export default NewBlog;
