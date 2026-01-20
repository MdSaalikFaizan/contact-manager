import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <h3>Contact Manager</h3>
      <div>
        {user ? (
          <>
            <span className="muted">{user.email}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="ml">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}