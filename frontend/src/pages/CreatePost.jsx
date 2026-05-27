import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CreatePost() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const submitForm = async (event) => {
    event.preventDefault();

    const newPostData = {
      title: title,
      author: author,
      content: content
    };

    try {
      await axios.post('http://localhost:5000/api/posts', newPostData);
      navigate('/');
    } catch (error) {
      alert('Failed to create post. Please try again.');
    }
  };

  return (
    <div className="form-container">
      <h2>Create a New Post</h2>
      
      <form onSubmit={submitForm}>
        <div className="form-group">
          <label className="form-label">Title</label>
          <input 
            type="text" 
            className="form-control" 
            value={title} 
            onChange={(event) => setTitle(event.target.value)}
            required 
            placeholder="Enter title here"
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Author Name</label>
          <input 
            type="text" 
            className="form-control" 
            value={author} 
            onChange={(event) => setAuthor(event.target.value)} 
            required 
            placeholder="Your name"
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">Post Content</label>
          <textarea 
            className="form-control" 
            value={content} 
            onChange={(event) => setContent(event.target.value)} 
            required 
            placeholder="Write your story..."
          ></textarea>
        </div>
        
        <button type="submit" className="btn">
          Publish Post
        </button>
      </form>
    </div>
  );
}

export default CreatePost;
