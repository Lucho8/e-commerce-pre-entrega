import { Link } from 'react-router-dom';
import './Item.css';

const Item = ({ id, nombre, precio, stock, imagen }) => {
  return (
    <div className="item-card">
      
      {imagen && <img src={imagen} alt={nombre} className="item-img" />}
      <h3>{nombre}</h3>
      <p>Precio: ${precio}</p>
      <p>Stock: {stock}</p>
      <Link to={`/producto/${id}`}>
        <button>Ver Detalles</button>
      </Link>
    </div>
  );
};

export default Item;