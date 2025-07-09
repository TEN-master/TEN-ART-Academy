import React from "react";
import { useParams } from "react-router-dom";

const blogPosts = {
  "spiderman-2-gameplay": {
    title: "All Eyes on Marvel’s Spider-Man 2 Gameplay",
    content:
      "Marvel Entertainment has delighted fans with the highly anticipated gameplay of Spider-Man 2. The graphics, storytelling, and action sequences have taken the excitement to new heights.",
    image: "/images/spd2.jpg",
  },
  "alone-in-the-dark": {
    title: "Alone in the Dark: The long-awaited reboot",
    content:
      "THQ Nordic has exciting news for fans of Alone in the Dark. The rebooted version releases soon and promises intense horror with modern visuals.",
    image: "/images/aid.jpg",
  },
  "ultimate-universe-comics": {
    title: "Marvel Unleashes a New Ultimate Universe",
    content:
      "Marvel introduces its new lineup of Ultimate Comics, offering fresh stories and reimagined characters. This is the perfect time to dive into the Marvel Universe again.",
    image: "/images/mrv.jpg",
  },
};

function BlogDetails() {
  const { slug } = useParams();
  const post = blogPosts[slug];

  if (!post)
    return <div className="p-10 text-center text-xl">Post not found!</div>;

  return (
    <div className="max-w-3xl mx-auto py-10 px-4">
      <img
        src={post.image}
        alt={post.title}
        className="w-full h-72 object-cover rounded-lg mb-6"
      />
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-700 text-lg whitespace-pre-line">
        {post.content}
      </p>
    </div>
  );
}

export default BlogDetails;
