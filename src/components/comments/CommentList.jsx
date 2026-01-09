import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../auth/AuthContext';
import CommentForm from './CommentForm';

const CommentList = ({ postId }) => {
  const { user } = useAuth();
  const loggedInUserId = user?._id || user?.id;

  const [comments, setComments] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    const res = await api.get(`/comments/${postId}`);
    setComments(res.data.data);
  };

  const handleAdd = (newComment) => {
    setComments(prev => [newComment, ...prev]);
  };

  const handleUpdate = (updatedComment) => {
    setComments(prev =>
      prev.map(c => c._id === updatedComment._id ? updatedComment : c)
    );
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete comment?')) return;
    await api.delete(`/comments/delete/${id}`);
    setComments(prev => prev.filter(c => c._id !== id));
  };

  return (
    <div className="comments-section">
      <h3 className="section-title">Comments</h3>

      {/* COMMENT FORM */}
      <CommentForm postId={postId} onSuccess={handleAdd} />

      {/* COMMENTS */}
      {comments.map(comment => {
  const isOwner = comment.author?._id === loggedInUserId;

  return (
    <div key={comment._id} className="comment-card">
      
      {/* 🔝 TOP BAR */}
      <div className="comment-header">
        <span className="comment-author">
          {comment.author?.name}
        </span>

        {isOwner && (
          <div className="comment-icons">
            <button
              className="icon-btn"
              title="Edit"
              onClick={() => setEditingId(comment._id)}
            >
              ✏️
            </button>

            <button
              className="icon-btn danger"
              title="Delete"
              onClick={() => handleDelete(comment._id)}
            >
              ❌
            </button>
          </div>
        )}
      </div>

      {/* ✏️ EDIT MODE */}
      {editingId === comment._id ? (
        <CommentForm
          postId={postId}
          commentId={comment._id}
          initialValue={comment.content}
          onSuccess={handleUpdate}
          onCancel={() => setEditingId(null)}
        />
      ) : (
        <>
          <p className="comment-content">{comment.content}</p>

          <p className="comment-meta">
            {new Date(comment.createdAt).toLocaleString()}
          </p>
        </>
      )}
    </div>
  );
})}
    </div>
  );
};

export default CommentList;
