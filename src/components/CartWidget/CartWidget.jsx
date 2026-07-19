import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import './CartWidget.css';

const CartWidget = () => {
  
  const { totalQuantity } = useContext(CartContext);

  return (
    <Link to="/carrito" className="cart-widget-link">
      🛒 {totalQuantity > 0 && <span>{totalQuantity}</span>}
    </Link>
  );
};
export default CartWidget;