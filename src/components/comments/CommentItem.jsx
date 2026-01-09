import { useState } from 'react';
import { useAuth } from '../../auth/AuthContext';
import api from '../../api/axios';
import CommentForm from './CommentForm';

const CommentItem = ({ comment, onUpdate, onDelete }) => {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);

  const isOwner =
    comment.author?._id === user?.id || user?.role === 'ADMIN';

  const deleteHandler = async () => {
    if (!window.confirm('Delete this comment?')) return;

    await api.delete(`/comments/delete/${comment._id}`);
    onDelete(comment._id);
  };

  if (editing) {
    return (
      <CommentForm
        commentId={comment._id}
        initialValue={comment.content}
        onSuccess={(updated) => {
          onUpdate(updated);
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <div className="comment-card">
      <p>{comment.content}</p>

      <p className="small muted">
        By {comment.author?.name} •{' '}
        {new Date(comment.createdAt).toLocaleString()}
      </p>

      {isOwner && (
        <div className="comment-actions">
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setEditing(true)}
          >
            ✏️ Edit
          </button>

          <button
            className="btn btn-danger btn-sm"
            onClick={deleteHandler}
          >
            ❌ Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default CommentItem;
