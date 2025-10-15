import NavBar from './NavBar';
import styles from './Header.module.css';
import BagIcon from '../assets/BagIcon';

const Header = ({ contadorEnCarrito = 0, estaAutenticado, setEstaAutenticado }) => {
  return (
    <header className={styles.header}>
      {/* Sección Izquierda: Logo */}
      <div className={styles.logo}>
        TTechTienda
      </div>
<div>
  {estaAutenticado ? (
    <button onClick={() => setEstaAutenticado(false)}>Logout</button>
  ) : (
    <button onClick={() => setEstaAutenticado(true)}>Login</button>
  )}
</div>
      {/* Sección Central: NavBar */}
      <div className={styles.navbarContainer}>
        <NavBar />
      </div>

      {/* Sección Derecha: Íconos */}
      <div className={styles.iconsContainer}>
        <div className={styles.iconoDeCarrito}>
          <BagIcon className={styles.icono} />
          {contadorEnCarrito > 0 && (
            <span className={styles.contadorDeCarrito}>
              {contadorEnCarrito}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
