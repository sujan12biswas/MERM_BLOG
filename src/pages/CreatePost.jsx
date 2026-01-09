import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const CreatePost = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const submitPost = async () => {
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      return;
    }

    try {
      await api.post('/posts', {
        title: title.trim(),
        content: content.trim()
      });

      navigate('/');
    } catch (err) {
      console.error(err);
      setError('Failed to create post');
    }
  };

  return (
    <div className="container-sm">
      <div className="card">
        <h1>Create Post</h1>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className="input-group">
          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input"
          />
        </div>

        <div className="input-group">
          <label>Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="input"
            rows={5}
          />
        </div>

        {/* IMPORTANT: button NOT inside form */}
        <button className="btn btn-primary" onClick={submitPost}>
          Publish
        </button>
      </div>
    </div>
  );
};

export default CreatePost;
