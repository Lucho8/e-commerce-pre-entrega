import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { Link } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const { cart } = useContext(CartContext);

  const totalPrecio = cart.reduce((acc, item) => acc + (item.precio * item.quantity), 0);

  const handleComprar = () => {
    alert('¡Gracias por tu compra! 🦸‍♂️💥 Tus cómics ya están siendo preparados.');
  };

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Tu carrito está vacío 🦇</h2>
        <Link to="/productos"><button>Ir a comprar</button></Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Tu Carrito de Compras</h2>
      {cart.map(item => (
        <div key={item.id} className="cart-item-row">
          {item.imagen && <img src={item.imagen} alt={item.nombre} className="cart-item-img" />}
          
          <div className="cart-item-info">
            <h4 className="cart-item-title">{item.nombre}</h4>
            <p className="cart-item-qty">Cantidad: {item.quantity}</p>
          </div>
          <p className="cart-item-subtotal">Subtotal: ${item.precio * item.quantity}</p>
        </div>
      ))}
      
      <h3 className="cart-total">Total a pagar: ${totalPrecio}</h3>
      
      <div className="cart-actions">
        <button className="btn-comprar" onClick={handleComprar}>
          Finalizar Compra 🚀
        </button>
      </div>
    </div>
  );
};
export default Cart;