import { NavLink } from 'react-router-dom';
import CartWidget from '../CartWidget/CartWidget';
import './NavBar.css';

const NavBar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => isActive ? 'active-link' : ''}>Inicio</NavLink>
      <NavLink to="/productos" className={({ isActive }) => isActive ? 'active-link' : ''}>Productos</NavLink>
      <CartWidget />
    </nav>
  );
};
export default NavBar;