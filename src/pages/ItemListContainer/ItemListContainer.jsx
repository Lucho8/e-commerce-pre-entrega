import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemList from "../../components/ItemList/ItemList";

const ItemListContainer = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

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

  if (loading) return <h2>Cargando cómics... 🦸‍♂️⏳</h2>;

  return (
    <div>
      <h2>Nuestro Catálogo de Cómics</h2>
      <ItemList productos={productos} />
    </div>
  );
};

export default ItemListContainer;
