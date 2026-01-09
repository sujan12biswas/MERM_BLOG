import { useState } from 'react';
import api from '../../api/axios';

const CommentBox = ({ postId, onCommentAdded }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const submitComment = async () => {
    if (!content.trim()) return;

    setLoading(true);
    try {
      const res = await api.post(
        `/posts/${postId}/comments`,
        { content }
      );

      console.log("Resp-->",res)
      console.log("Resp-->",res?.data?.data)

      onCommentAdded(res.data.data);
      setContent('');
    } catch (err) {
      alert('Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="comment-box">
      <textarea
        className="input"
        placeholder="Write a comment..."
        rows={3}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        className="btn btn-primary"
        onClick={submitComment}
        disabled={loading}
      >
        {loading ? 'Posting...' : 'Post Comment'}
      </button>
    </div>
  );
};

export default CommentBox;
