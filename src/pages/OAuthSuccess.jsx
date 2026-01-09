import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

/**
 * Handles OAuth redirect from backend.
 * Redirects user based on role.
 */
const OAuthSuccess = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const accessToken = params.get('accessToken');
    const refreshToken = params.get('refreshToken');

    if (!accessToken || !refreshToken) {
      navigate('/login');
      return;
    }

    // Decode JWT payload (no library needed)
    const payload = JSON.parse(
      atob(accessToken.split('.')[1])
    );

    const user = {
      id: payload.id,
      role: payload.role
    };

    // Save tokens
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);

    // Update auth context
    login({
      user,
      tokens: { accessToken, refreshToken }
    });

    // ROLE-BASED REDIRECT
    if (user.role === 'ADMIN') {
      navigate('/admin');
    } else {
      navigate('/');
    }
  }, []);

  return <p>Signing you in...</p>;
};

export default OAuthSuccess;
