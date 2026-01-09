import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../auth/AuthContext";
import { FaGoogle, FaFacebookF } from "react-icons/fa";

/**
 * Login page.
 * Supports manual login and OAuth login.
 */
const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  // Controlled input state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  /**
   * Handles manual login using email & password
   */
  const manualLogin = async () => {
    try {
      setError("");

      const res = await api.post("/auth/login", {
        email,
        password,
      });

      // console.log("res-->",res)

      login(res.data);
      // console.log("res-->",res)

      if (res.data.user.role === "ADMIN") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Login failed");
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/api/v1/auth/google";
  };

  const handleFacebookLogin = () => {
    window.location.href = "http://localhost:5000/api/v1/auth/facebook";
  };

  return (
    <div className="container-sm">
      <div className="card login-card">
        <h1 className="page-title">Login</h1>

        {/* Email */}
        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            className="input"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            className="input"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Error message */}
        {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

        {/* Manual login button */}
        <button className="btn btn-primary btn-full" onClick={manualLogin}>
          Login
        </button>

        {/* OAuth login */}
        <div className="social-login">
  <button
    type="button"
    className="social-btn google-btn"
    onClick={handleGoogleLogin}
  >
    <FaGoogle className="social-icon" />
    <span>Continue with Google</span>
  </button>

  <button
    type="button"
    className="social-btn facebook-btn"
    onClick={handleFacebookLogin}
  >
    <FaFacebookF className="social-icon" />
    <span>Continue with Facebook</span>
  </button>
</div>
      </div>
    </div>
  );
};

export default Login;
