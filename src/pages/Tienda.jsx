import Productos from '../componentes/Productos.jsx';
import Carrito from '../componentes/Carrito.jsx';

const Tienda = ({ carrito, agregarAlCarrito, eliminarDelCarrito }) => {
  return (
    <>
      <Productos agregarProducto={agregarAlCarrito} />
      <hr />
      <Carrito
        productosEnCarrito={carrito}
        productosEliminados={eliminarDelCarrito}
      />
    </>
  );
};

export default Tienda;
