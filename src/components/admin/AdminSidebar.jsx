import { NavLink } from 'react-router-dom';

const AdminSidebar = () => {
  return (
    <aside className="admin-sidebar">
      <h2 className="admin-title">Admin Panel</h2>

      <nav>
        <NavLink to="/admin" end>
          Dashboard
        </NavLink>
        <NavLink to="/admin/users">
          Users
        </NavLink>
        <NavLink to="/admin/posts">
          Posts
        </NavLink>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
