import { useState, useEffect } from 'react';
import api from '../../api/axios';

const CommentForm = ({
  postId,
  onSuccess,
  initialValue = '',
  commentId = null,
  onCancel
}) => {
  const [content, setContent] = useState(initialValue);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setContent(initialValue);
  }, [initialValue]);

  const submitHandler = async (e) => {
  e.preventDefault();
  if (!content.trim()) return;

  setLoading(true);
  try {
    let res;

    // EDIT comment
    if (commentId) {
      res = await api.put(`/comments/update/${commentId}`, {
        content
      });
    }
    // CREATE comment
    else {
      res = await api.post(`/comments/${postId}`, {
        content
      });
    }
    console.log("onSuccess-->",onSuccess)
    // SAFE CALLBACK
    if (onSuccess && typeof onSuccess === 'function') {
      onSuccess(res.data.data);
    }

    setContent('');
  } catch (err) {
    console.error(err);
    alert('Failed to save comment');
  } finally {
    setLoading(false);
  }
};


  return (
    <form className="comment-form" onSubmit={submitHandler}>
      <textarea
        rows="3"
        placeholder="Write a comment..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        <button className="btn btn-primary" disabled={loading}>
          {commentId ? 'Update' : 'Post'}
        </button>

        {commentId && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default CommentForm;
