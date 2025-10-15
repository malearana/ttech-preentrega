import { useState } from 'react';
import Header from './componentes/Header';
import Inicio from './pages/Inicio';
import Tienda from './pages/Tienda';
import { Routes, Route } from 'react-router-dom';
import ProductoDetalle from './pages/ProductoDetalle';
import Footer from './componentes/Footer';
import RutaProtegida from './componentes/RutaProtegida';

function App() {
  const [carrito, setCarrito] = useState([]);

  const [estaAutenticado, setEstaAutenticado] = useState(false);

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const eliminarDelCarrito = (idAEliminar) => {
    setCarrito(carrito.filter((_, indice) => indice !== idAEliminar));
  };

  return (
    <>
      <Header
  contadorEnCarrito={carrito.length}
  estaAutenticado={estaAutenticado}
  setEstaAutenticado={setEstaAutenticado}
/>
      <Routes>
        <Route path='/' element={<Inicio />} />
        <Route
    path="/tienda"
    element={
      <RutaProtegida estaAutenticado={estaAutenticado}>
        <Tienda
          carrito={carrito}
          agregarAlCarrito={agregarAlCarrito}
          eliminarDelCarrito={eliminarDelCarrito}
        />
      </RutaProtegida>
    }
  />
        <Route path='/productos/:id' element={<ProductoDetalle />} />

        
      </Routes>
      <Footer />
    </>
  );
}

export default App;
