import './Navbar.css';
import {Link} from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Navbar({ onNavigate }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <ul className="menu">

        <li className="dropdown">
          <span>Weather</span>
          <ul className="submenu">
            <Link to='/weather'><li>Get All</li></Link>
            <li>Add</li>
          </ul>
        </li>

        <li className="dropdown">
        <Link to='/products'> <span>All Products</span></Link> 
        
        </li>

        <li className="dropdown">
          <span>Sign up</span>
          <ul className="submenu">
            <Link to='/login'><li>Login</li></Link>
            <Link to='/register'><li>Register</li></Link>
            <li>Monthly</li>
          </ul>
        </li>

        {isAuthenticated ? (
          <>
            <li>{user?.name}</li>
            <li><button onClick={handleLogout}>Logout</button></li>
          </>
        ) : (
          <li><a href="/login">Login</a></li>
        )}

      </ul>
    </nav>
  );
}

export default Navbar;
