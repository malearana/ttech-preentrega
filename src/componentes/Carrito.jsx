

const Carrito = ({ productosEnCarrito, productosEliminados }) => {
  if (!productosEnCarrito.length) return <p>Carrito vacío</p>;

  return (
    <div>
      <h3>Carrito</h3>
      <ul>
        {productosEnCarrito.map((p, i) => (
          <li key={i} style={{ marginBottom: '8px' }}>
            {p.title} - ${p.price.toFixed(2)}
            <button
              style={{
                marginLeft: '10px',
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '4px 8px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
              onClick={() => productosEliminados(i)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Carrito;