import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getSinglePost = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/posts/${id}`);
        setPost(response.data);
      } catch (error) {
        console.error('Failed to get post', error);
      } finally {
        setIsLoading(false);
      }
    };

    getSinglePost();
  }, [id]);

  const deletePost = async () => {
    const isConfirmed = window.confirm('Are you sure you want to delete this post?');
    
    if (isConfirmed) {
      try {
        await axios.delete(`http://localhost:5000/api/posts/${id}`);
        navigate('/');
      } catch (error) {
        alert('Failed to delete the post.');
      }
    }
  };

  if (isLoading) return <h2>Loading post...</h2>;
  
  if (!post) return <h2>Post not found!</h2>;

  return (
    <div>
      <Link to="/" className="btn-outline">Back to Home</Link>
      
      <div className="post-detail" style={{ marginTop: '20px' }}>
        <h1>{post.title}</h1>
        <p className="post-meta">Written by {post.author}</p>
        
        <p style={{ marginTop: '20px', lineHeight: '1.6' }}>
          {post.content}
        </p>
        
        <button 
          onClick={deletePost} 
          style={{ marginTop: '30px', backgroundColor: 'red', color: 'white', border: 'none', padding: '10px', cursor: 'pointer' }}
        >
          Delete Post
        </button>
      </div>
    </div>
  );
}

export default PostDetails;
