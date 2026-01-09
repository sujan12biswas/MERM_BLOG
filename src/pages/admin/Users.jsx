import { useEffect, useState } from 'react';
import api from '../../api/axios';
import AdminLayout from '../../components/admin/AdminLayout';

const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get('/admin/users').then((res) => {
      setUsers(res.data.data.users);
    });
  }, []);

  const banUser = async (id) => {
    await api.patch(`/admin/users/${id}/ban`);
    setUsers(users.map(u => u._id === id ? { ...u, isBanned: true } : u));
  };

  const unbanUser = async (id) => {
    await api.patch(`/admin/users/${id}/unban`);
    setUsers(users.map(u => u._id === id ? { ...u, isBanned: false } : u));
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete user permanently?')) return;
    await api.delete(`/admin/users/${id}`);
    setUsers(users.filter(u => u._id !== id));
  };

  return (
    <AdminLayout>
      <h1>Users</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.isBanned ? 'Banned' : 'Active'}</td>
              <td>
                {user.role !== 'ADMIN' && (
                  <>
                    {!user.isBanned ? (
                      <button onClick={() => banUser(user._id)}>Ban</button>
                    ) : (
                      <button onClick={() => unbanUser(user._id)}>Unban</button>
                    )}
                    <button className="danger" onClick={() => deleteUser(user._id)}>
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default Users;
