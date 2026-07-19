import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config.js";
import ItemList from "../../components/ItemList/ItemList";
import { Form, Spinner } from "react-bootstrap";
import { Helmet } from "react-helmet";

const ItemListContainer = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setLoading(true);
    const comicsRef = collection(db, "productos");

    getDocs(comicsRef)
      .then((resp) => {
        const docsMapeados = resp.docs.map((doc) => {
          return { id: doc.id, ...doc.data() };
        });
        setProductos(docsMapeados);
      })
      .catch((error) => console.error("Error al cargar:", error))
      .finally(() => setLoading(false));
  }, []);

  const productosFiltrados = productos.filter((prod) =>
    prod.nombre.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <h2 className="mt-3">Cargando cómics... 🦸‍♂️⏳</h2>
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      <Helmet>
        <title>Catálogo de Cómics | Tu eCommerce</title>
        <meta
          name="description"
          content="Descubrí los mejores cómics al mejor precio. ¡Llevate la nueva colección de X-Men y más!"
        />
      </Helmet>

      <h2 className="text-center mb-4">Nuestro Catálogo de Cómics</h2>

      <Form.Control
        type="text"
        placeholder="Buscar cómic por nombre (Ej: X-Men, Batman)..."
        className="mb-4 shadow-sm"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {productosFiltrados.length > 0 ? (
        <ItemList productos={productosFiltrados} />
      ) : (
        <h4 className="text-center mt-5 text-muted">
          No encontramos cómics con ese nombre. 😢
        </h4>
      )}
    </div>
  );
};

export default ItemListContainer;
