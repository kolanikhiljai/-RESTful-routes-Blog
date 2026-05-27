import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getPosts = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/posts');
        setPosts(response.data);
      } catch (error) {
        console.error('Failed to get posts', error);
      } finally {
        setIsLoading(false);
      }
    };

    getPosts();
  }, []);

  if (isLoading) {
    return <h2>Loading posts...</h2>;
  }

  return (
    <div>
      <h1>All Blog Posts</h1>
      
      {posts.length === 0 ? (
        <p>No posts yet! Click "Write a Post" to create one.</p>
      ) : (
        <div className="post-grid">
          {posts.map((post) => (
            <div key={post._id} className="post-card">
              <h2 className="post-title">{post.title}</h2>
              <p className="post-meta">By {post.author}</p>
              
              <Link to={`/posts/${post._id}`} className="btn-outline">
                Read More
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
