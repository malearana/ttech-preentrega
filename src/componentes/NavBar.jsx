import { Link } from "react-router-dom";
import styles from './NavBar.module.css'; 


const NavBar = () => {
  return(
    <nav>
      <ul className={styles.lista}>
        <li className={styles.item}>
          <Link to="/" className={styles.link}>Inicio</Link>
          <Link to="/tienda" className={styles.link}>Tienda</Link>
          <Link to="/carrito" className={styles.link}>Carrito</Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;