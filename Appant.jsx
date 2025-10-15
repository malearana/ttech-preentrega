import { useState } from 'react';
import Header from './componentes/Header';
import Inicio from './pages/Inicio';
import Tienda from './pages/Tienda';
import { Routes, Route } from 'react-router-dom';
import ProductoDetalle from './pages/ProductoDetalle';
import Footer from './componentes/Footer';


function App() {
   //const [estaAutenticado, setEstaAutenticado] = useState(false);
  // que se muestra
  return (
    <>
      <Header/>
        <Routes> 
        <Route path='/' element={<Inicio/>}/> 
        <Route path='/tienda' element={<Tienda/>}/> 
        <Route path='/productos/:id' element={<ProductoDetalle/>}/>
        </Routes> 
      <Footer/>     
    </>
  )
}

export default App