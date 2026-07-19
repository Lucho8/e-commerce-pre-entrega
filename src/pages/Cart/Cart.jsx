import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";
import { writeBatch, doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import Swal from "sweetalert2";
import "./Cart.css";

const Cart = () => {
  const { cart, clearCart } = useContext(CartContext);

  const totalPrecio = cart.reduce(
    (acc, item) => acc + item.precio * item.quantity,
    0,
  );

  const handleComprar = async () => {
    try {
      const batch = writeBatch(db);
      const outOfStock = [];

      for (const item of cart) {
        const productoRef = doc(db, "productos", item.id);
        const productoSnap = await getDoc(productoRef);
        const stockActual = productoSnap.data().stock;

        if (stockActual >= item.quantity) {
          batch.update(productoRef, { stock: stockActual - item.quantity });
        } else {
          outOfStock.push(item.nombre);
        }
      }

      if (outOfStock.length === 0) {
        await batch.commit();
        clearCart();
        Swal.fire({
          title: "¡Éxito!",
          text: "¡Gracias por tu compra! 🦸‍♂️💥 Tus cómics ya están siendo preparados.",
          icon: "success",
        });
      } else {
        Swal.fire({
          title: "Sin stock suficiente",
          text: `No hay stock para: ${outOfStock.join(", ")}`,
          icon: "error",
        });
      }
    } catch (error) {
      console.error("Error al procesar la compra", error);
      Swal.fire("Error", "Hubo un problema al procesar la compra.", "error");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Tu carrito está vacío 🦇</h2>
        <Link to="/productos">
          <button>Ir a comprar</button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Tu Carrito de Compras</h2>
      {cart.map((item) => (
        <div key={item.id} className="cart-item-row">
          {item.imagen && (
            <img
              src={item.imagen}
              alt={item.nombre}
              className="cart-item-img"
            />
          )}

          <div className="cart-item-info">
            <h4 className="cart-item-title">{item.nombre}</h4>
            <p className="cart-item-qty">Cantidad: {item.quantity}</p>
          </div>
          <p className="cart-item-subtotal">
            Subtotal: ${item.precio * item.quantity}
          </p>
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
