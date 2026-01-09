import { useEffect, useState } from 'react';
import api from '../../api/axios';
import AdminLayout from '../../components/admin/AdminLayout';

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => {
      setStats(res.data.data);
    });
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <AdminLayout>
      <h1>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>

        <div className="stat-card">
          <h3>Total Posts</h3>
          <p>{stats.totalPosts}</p>
        </div>

        <div className="stat-card">
          <h3>Total Comments</h3>
          <p>{stats.totalComments}</p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
