import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../auth/AuthContext";

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState("MY");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await api.get("/posts");
        setPosts(res.data.data.posts || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const deletePost = async (postId) => {
    if (!window.confirm("Delete this post?")) return;
    await api.delete(`/posts/${postId}`);
    setPosts(posts.filter((p) => p._id !== postId));
  };
  console.log("user-->",user);
  console.log("posts-->",posts);
  const myPosts = posts.filter((p) => p.author?._id === user?.id );
  console.log("myPosts-->",myPosts);
  const otherPosts = posts.filter((p) => p.author?._id !== user?.id);
  console.log("otherPosts-->",otherPosts);
  const displayedPosts = activeTab === "MY" ? myPosts : otherPosts;

  return (
    <div className="container">
      {/* TOP BAR */}
      <div className="posts-top-bar">
        <div className="tabs">
          <button
            className={`tab ${activeTab === "MY" ? "active" : ""}`}
            onClick={() => setActiveTab("MY")}
          >
            My Posts
          </button>
          <button
            className={`tab ${activeTab === "OTHER" ? "active" : ""}`}
            onClick={() => setActiveTab("OTHER")}
          >
            Other Posts
          </button>
        </div>

        <Link to="/create-post" className="btn btn-primary">
          + Create Post
        </Link>
      </div>

      {loading && <p>Loading posts...</p>}

      {!loading &&
        displayedPosts.map((post) => {
          const isOwner = post.author?._id === user?.id;

          return (
            <div key={post._id} className="post-card">
              {/* ✅ TITLE + DELETE (SAME LINE) */}
              <div className="post-header">
                <h2 className="post-title">
                  <Link to={`/posts/${post.slug}`} className="post-title-link">
                    {post.title}
                  </Link>
                </h2>

                {isOwner && (
                  <button
                    className="post-delete-icon"
                    onClick={() => deletePost(post._id)}
                    title="Delete post"
                  >
                    ❌
                  </button>
                )}
              </div>

              {/* CONTENT */}
              <p className="post-content">{post.content}</p>

              {/* META */}
              <p className="post-meta">
                By {post.author?.name} •{" "}
                {new Date(post.createdAt).toLocaleString()}
              </p>

              {/* 🔽 FOOTER */}
              <div className="post-footer">
                <Link to={`/posts/${post.slug}`} className="post-comment-btn">
                  💬 Add Comment
                </Link>

                {isOwner && (
                  <button
                    className="post-edit-btn"
                    onClick={() => navigate(`/posts/edit/${post._id}`)}
                    title="Edit post"
                  >
                    ✏️
                  </button>
                )}
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default Home;
