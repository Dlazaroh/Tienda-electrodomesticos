function Carrito({ carrito = [], eliminarCarrito }) {
  const productosAgrupados = carrito.reduce((acumulador, item) => {
    const productoExistente = acumulador.find(p => p.id === item.id);
    if (productoExistente) {
      productoExistente.cantidad += 1;
    } else {
      acumulador.push({ ...item, cantidad: 1 });
    }
    return acumulador;
  }, []);

  const total = productosAgrupados.reduce(
    (acum, item) => acum + (item.precio * item.cantidad), 0
  );

  return (
    <div className="container my-4 p-4 border rounded shadow-sm bg-light">
      <h3 className="fw-bold text-dark mb-3 d-flex justify-content-between align-items-center fs-4 fs-md-3">
        <span>Carrito 🛒</span>
        <span className="badge bg-primary rounded-pill">{carrito.length}</span>
      </h3>
      <main className="bg-white border rounded p-2 mb-3">
        {productosAgrupados.length === 0 ? (
          <p className="text-muted text-center py-3 my-0">El carrito está vacío</p>
        ) : (
          productosAgrupados.map((item) => (
            <div 
              key={item.id} 
              className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center p-3 border-bottom last-border-0 gap-2"
            >
              <div>
                <h6 className="fw-bold mb-1 text-dark">
                  {item.nombre} 
                  {/* INDICADOR MULTIPLICADOR: Si hay más de uno, muestra x2, x3, etc. */}
                  {item.cantidad > 1 && (
                    <span className="badge bg-warning text-dark ms-2 fw-bold fs-6">
                      x{item.cantidad}
                    </span>
                  )}
                </h6>
                <small className="text-muted">
                  Precio unitario: Q{item.precio.toFixed(2)}
                </small>
              </div>

              <div className="d-flex align-items-center justify-content-between justify-content-sm-end gap-3">
                <span className="fw-bold text-success fs-5">
                  Q{(item.precio * item.cantidad).toFixed(2)}
                </span>
                <button 
                  className="btn btn-outline-danger btn-sm px-3" 
                  onClick={() => eliminarCarrito(item.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))
        )}
      </main>
      
      <div className="d-flex justify-content-between align-items-center pt-2">
        <h4 className="fw-bold text-dark m-0 fs-5 fs-md-4">Total a pagar:</h4>
        <h4 className="fw-bold text-primary m-0 fs-4 fs-md-3">
          Q{total.toFixed(2)}
        </h4>
      </div>
    </div>
  );
}

export default Carrito;
