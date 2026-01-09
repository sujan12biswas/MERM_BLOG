import { useEffect, useState } from 'react';
import api from '../../api/axios';
import AdminLayout from '../../components/admin/AdminLayout';

const Posts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get('/admin/posts').then(res => {
      setPosts(res.data.data.posts);
    });
  }, []);

  const deletePost = async (id) => {
    await api.patch(`/admin/posts/${id}/delete`);
    setPosts(posts.map(p => p._id === id ? { ...p, isDeleted: true } : p));
  };

  const restorePost = async (id) => {
    await api.patch(`/admin/posts/${id}/restore`);
    setPosts(posts.map(p => p._id === id ? { ...p, isDeleted: false } : p));
  };

  return (
    <AdminLayout>
      <h1>Posts</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {posts.map(post => (
            <tr key={post._id}>
              <td>{post.title}</td>
              <td>{post.author?.name}</td>
              <td>{post.isDeleted ? 'Deleted' : 'Active'}</td>
              <td>
                {!post.isDeleted ? (
                  <button onClick={() => deletePost(post._id)}>Delete</button>
                ) : (
                  <button onClick={() => restorePost(post._id)}>Restore</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default Posts;
