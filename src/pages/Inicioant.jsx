import { useState } from 'react';
import Productos from '../componentes/Productos';


import Carrito from '../componentes/Carrito.jsx';

const Inicio = () => {
  const [carrito, setCarrito] = useState([]);
  
  
  
  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };
  
  
  const eliminarDelCarrito = (idAEliminar) => {
    setCarrito(carrito.filter((_, indice) => indice !== idAEliminar));
  };

  return(
    <>
      <Productos agregarProducto={agregarAlCarrito}/>
      <hr/>
      <Carrito 
        productosEnCarrito={carrito}
        productosEliminados={eliminarDelCarrito}
      />
    </>
  );
}

export default Inicio;