import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="brand">MovieFonder</div>
      <div className="links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''} end>
          Home
        </NavLink>
        <NavLink to="/search" className={({ isActive }) => isActive ? 'active' : ''}>
          Search
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => isActive ? 'active' : ''}>
          Favorites
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
