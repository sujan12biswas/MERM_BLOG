import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import CommentForm from '../components/comments/CommentForm';
import CommentList from '../components/comments/CommentList';

const PostDetails = () => {
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Fetch post
   */
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.get(`/posts/slug/${slug}`);
        setPost(res.data.data);
      } catch (err) {
        setError('Failed to load post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  /**
   * Fetch comments
   */
  useEffect(() => {
    if (!post?._id) return;

    const fetchComments = async () => {
      const res = await api.get(`/comments/${post._id}`);
      setComments(res.data.data || []);
    };

    fetchComments();
  }, [post]);

  /**
   * When new comment is added
   */
  const handleCommentAdded = (newComment) => {
    setComments((prev) => [newComment, ...prev]);
  };

  if (loading) return <p className="container">Loading...</p>;
  if (error) return <p className="container error">{error}</p>;

  return (
    <div className="container-sm">
      {/* POST */}
      <div className="card">
        <h1>{post.title}</h1>
        <p>{post.content}</p>

        <p className="muted">
          By {post.author?.name} •{' '}
          {new Date(post.createdAt).toLocaleString()}
        </p>
      </div>

      {/* COMMENTS */}
      <div className="comments-section">
        {/* <h3 className="section-title">Comments</h3> */}

        {/* ✅ ADD COMMENT */}
        {/* <CommentForm
          postId={post._id}
          onCommentAdded={handleCommentAdded}
        /> */}

        {/* ✅ COMMENTS LIST */}
        {/* <CommentList
          comments={comments}
          setComments={setComments}
        /> */}
        <CommentList postId={post._id} />
      </div>
    </div>
  );
};

export default PostDetails;
