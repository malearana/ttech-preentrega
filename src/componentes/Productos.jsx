import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import styles from './Productos.module.css'; 
// Se pide para la pre-entrega
const Productos = ({ agregarProducto }) => {
  
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const URL = 'https://fakestoreapi.com/products';

  useEffect(() => {
    fetch(URL)
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setProductos(datos);
        setCargando(false);
      })
      .catch((error) => {
        setError('Error al cargar productos');
        setCargando(false);
      });
  },[]);

  if (cargando) return 'Cargando productos...';
  if (error) return error;

  return(
  <div className={styles.listaProductos}>
  <h2>Productos</h2>

  <div className={styles.gridProductos}>
    {productos.map((producto) => (
      <div className={styles.cardProducto} key={producto.id}>
        <img
          src={producto.image}
          alt={producto.title}
          className={styles.imagenProducto}
        />

        <h3 className={styles.tituloProducto}>{producto.title}</h3>
        <p className={styles.precioProducto}>${producto.price}</p>

        <div className={styles.accionesProducto}>
          <button
            className={styles.btnAgregar}
            onClick={() => agregarProducto(producto)}
          >
            Agregar
          </button>
          <p></p>
          <Link className={styles.btnDetalles} to={`/productos/${producto.id}`}>
            Ver detalles
          </Link>
        </div>
      </div>
    ))}
  </div>
</div>


  /* <div>
      <h2>Productos</h2>
      <ul>
        {productos.map((producto) => (
          <li key={producto.id}>
            {producto.title} : {producto.price}$
            <img src={producto.image} height={80} width={80}/>
            <button onClick={() => agregarProducto(producto)}>Agregar</button>
            <Link to={`/productos/${producto.id}`} >Detalles</Link>
          </li>
        ))} 
      </ul>
    </div>*/
  );
};

export default Productos;