import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import './CartWidget.css';

const CartWidget = () => {
  const { totalItems } = useContext(CartContext);

  return (
    <Link to="/carrito" className="cart-widget-link">
      🛒 {totalItems > 0 && <span>{totalItems}</span>}
    </Link>
  );
};
export default CartWidget;