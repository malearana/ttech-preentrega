import { Navigate } from 'react-router-dom';

const RutaProtegida = ({ estaAutenticado, children }) => {
  if (!estaAutenticado) {
    // Redirige al inicio si no está autenticado
    return <Navigate to="/" />;
  }
  // Si está autenticado, renderiza el componente hijo
  return children;
};

export default RutaProtegida;