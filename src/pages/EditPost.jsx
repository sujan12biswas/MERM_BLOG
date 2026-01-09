import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';

/**
 * Edit Post Page
 * Enhancements:
 * - Prefill title & content
 * - Disable save if no changes
 * - Show last updated time
 * - Cancel button
 * - Optimistic UI update
 */
const EditPost = () => {
  const { postId } = useParams();
  const navigate = useNavigate();

  // Current editable values
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  // Original values (used to detect changes)
  const [originalTitle, setOriginalTitle] = useState('');
  const [originalContent, setOriginalContent] = useState('');

  const [updatedAt, setUpdatedAt] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  /**
   * Fetch post details
   */
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.get(`/posts/id/${postId}`);
        // console.log("Res-->",res);

        // Handle wrapped or direct response
        const post = res.data.data.post || res.data.data;


        setTitle(post.title);
        setContent(post.content);

        // Store originals for comparison
        setOriginalTitle(post.title);
        setOriginalContent(post.content);

        setUpdatedAt(post.updatedAt);
      } catch (err) {
        setError('Failed to load post data');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postId]);

  /**
   * Check if form has changes
   */
  const hasChanges =
    title !== originalTitle || content !== originalContent;

  /**
   * Update post (Optimistic UI)
   */
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!hasChanges) return;

    setSaving(true);
    setError('');

    // Optimistic UI: assume success
    const optimisticUpdatedAt = new Date().toISOString();
    setUpdatedAt(optimisticUpdatedAt);

    try {
      await api.patch(`/posts/${postId}`, {
        title,
        content
      });

      navigate('/');
    } catch (err) {
      setError('Failed to update post. Please try again.');
      setUpdatedAt(null); // rollback optimistic update
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading post...</p>;

  return (
    <div className="container-sm">
      <div className="card">
        <h1 className="page-title">Edit Post</h1>

        {/* Last updated info */}
        {updatedAt && (
          <p className="muted" style={{ marginBottom: '12px' }}>
            Last updated:{' '}
            {new Date(updatedAt).toLocaleString()}
          </p>
        )}

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleUpdate}>
          {/* Title */}
          <div className="input-group">
            <label>Title</label>
            <input
              className="input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Content */}
          <div className="input-group">
            <label>Content</label>
            <textarea
              className="input"
              rows="6"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          {/* Actions */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              marginTop: '16px'
            }}
          >
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!hasChanges || saving}
            >
              {saving ? 'Updating...' : 'Update Post'}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>
          </div>

          {/* Hint */}
          {!hasChanges && (
            <p className="muted" style={{ marginTop: '8px' }}>
              No changes to save
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default EditPost;
