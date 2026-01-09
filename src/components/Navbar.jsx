import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isLoginPage = location.pathname === '/login';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* Left */}
        <div className="navbar-left">
          <h1
            className="navbar-brand"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate('/')}
          >
            Blogify
          </h1>
        </div>

        {/* Right */}
        <div className="navbar-right">
          {/* 👉 Login Page → Show Register */}
          {isLoginPage && (
            <button
              className="btn btn-primary btn-full"
              onClick={() => navigate('/register')}
            >
              Register
            </button>
          )}

          {/* 👉 Logged in → Show Logout */}
          {user && !isLoginPage && (
            <button
              className="btn btn-danger"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
