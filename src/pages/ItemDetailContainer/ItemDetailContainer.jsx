import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { CartContext } from "../../context/CartContext";
import "./ItemDetailContainer.css";

const ItemDetailContainer = () => {
  const { id } = useParams();

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    setLoading(true);

    const comicRef = doc(db, "productos", id);

    getDoc(comicRef)
      .then((resp) => {
        if (resp.exists()) {
          setProducto({ id: resp.id, ...resp.data() });
        } else {
          setError("El cómic que buscas no existe.");
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <h2>Cargando los detalles del cómic... 🦸‍♂️⏳</h2>;
  if (error) return <h2>Ocurrió un error: {error} ❌</h2>;

  return (
    <div className="item-detail-layout">
      {producto.imagen && (
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="item-detail-img"
        />
      )}
      <div className="item-detail-info">
        <h2>{producto.nombre}</h2>
        <p>
          <strong>Descripción:</strong> {producto.descripcion}
        </p>
        <p>
          <strong>Precio:</strong> ${producto.precio}
        </p>
        <p>
          <strong>Stock disponible:</strong> {producto.stock}
        </p>

        <button onClick={() => addToCart(producto, 1)}>
          Agregar al Carrito 🛒
        </button>
      </div>
    </div>
  );
};

export default ItemDetailContainer;
