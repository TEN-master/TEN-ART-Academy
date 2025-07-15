import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Post() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:8000/blog/api/posts/')
            .then((res) => {
                const filteredPosts = res.data.filter(post =>
                    post.image &&
                    post.description &&
                    post.description.trim() !== '' &&
                    !post.video_file && 
                    !post.video_url && 
                    !post.embed_video_url
                );
                setPosts(filteredPosts);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Error fetching posts:', err);
                setError('Failed to load posts.');
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading posts...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h1>All Blog Posts (No Videos)</h1>
            {posts.map((post) => (
                <div key={post.id}>
                    <h2>{post.title}</h2>
                    <img src={post.image} alt={post.title} width="300" />
                    <p>{post.description}</p>
                </div>
            ))}
        </div>
    );
}

export default Post;
