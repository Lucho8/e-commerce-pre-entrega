import { useState, useEffect } from 'react';
import { db } from '../../firebase/config.js'; 
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { Spinner, Table, Button, Form } from 'react-bootstrap';
import { FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';
import './AdminPanel.css';

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  
  const [newProduct, setNewProduct] = useState({ 
    nombre: '', 
    precio: '', 
    stock: '', 
    imagen: '', 
    descripcion: '' 
  });

  
  const productsRef = collection(db, 'productos');

  const fetchProducts = async () => {
    try {
      const data = await getDocs(productsRef);
      setProducts(data.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    } catch (error) {
      Swal.fire('Error', 'Hubo un problema al cargar los productos', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.nombre || newProduct.precio <= 0) {
      return Swal.fire('Atención', 'Datos inválidos. El precio debe ser mayor a 0.', 'warning');
    }
    try {
      
      await addDoc(productsRef, { 
        ...newProduct, 
        precio: Number(newProduct.precio),
        stock: Number(newProduct.stock)
      });
      Swal.fire('¡Éxito!', 'Producto agregado', 'success');
      

      setNewProduct({ nombre: '', precio: '', stock: '', imagen: '', descripcion: '' });
      fetchProducts();
    } catch (error) {
      Swal.fire('Error', 'No se pudo agregar el producto', 'error');
    }
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: '¿Estás seguro?',
      text: "No podrás revertir esto",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar'
    }).then(async (result) => {
      if (result.isConfirmed) {
        await deleteDoc(doc(db, 'productos', id));
        Swal.fire('Eliminado!', 'El producto ha sido borrado.', 'success');
        fetchProducts();
      }
    });
  };

  if (loading) return <Spinner animation="border" className="d-block mx-auto mt-5" />;

  return (
    <div className="container mt-4 admin-panel-wrapper">
      <h2 className="mb-4 text-dark">Panel de Administración</h2>
      
      <div className="admin-form-container mb-5">
        <h4>Agregar nuevo cómic</h4>
        <Form onSubmit={handleAddProduct}>
          <Form.Group className="mb-2">
            <Form.Control type="text" placeholder="Nombre (Ej: X-Men #30)" value={newProduct.nombre} onChange={(e) => setNewProduct({...newProduct, nombre: e.target.value})} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Control type="number" placeholder="Precio" value={newProduct.precio} onChange={(e) => setNewProduct({...newProduct, precio: e.target.value})} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Control type="number" placeholder="Stock" value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Control type="text" placeholder="URL de la Imagen" value={newProduct.imagen} onChange={(e) => setNewProduct({...newProduct, imagen: e.target.value})} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Control as="textarea" placeholder="Descripción" value={newProduct.descripcion} onChange={(e) => setNewProduct({...newProduct, descripcion: e.target.value})} />
          </Form.Group>
          <Button variant="success" type="submit">Agregar Producto</Button>
        </Form>
      </div>

      <div className="admin-table">
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.nombre}</td>
                <td>${p.precio}</td>
                <td>{p.stock}</td>
                <td>
                  <Button variant="danger" onClick={() => handleDelete(p.id)}><FaTrash /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default AdminPanel;