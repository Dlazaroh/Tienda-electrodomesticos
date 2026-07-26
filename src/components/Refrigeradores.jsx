function Refrigeradores({ item, agregarCarrito }) {
    return (
        <div className="col-12 col-md-6 col-lg-4 mb-4 g-8">
            <div className="card h-100 shadow-md">
                <img 
                    className="card-img-top object-fit-cover w-100" 
                    src={item.imagen} 
                    alt={item.nombre}
                />
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold text-dark">{item.nombre}</h5>
                    <h6 className="card-subtitle mb-2 text-muted text-uppercase small">{item.marca}</h6>
                    <p className="card-text text-secondary mb-2 small">Modelo: {item.modelo}</p>
                    <p className="card-text text-muted flex-grow-1">{item.descripcion}</p>
                    <div className="mt-auto pt-3 border-top">
                        <p className="card-text fs-5 mb-3">
                            <strong>Precio:</strong> <span className="text-success fw-bold">Q{item.precio.toFixed(2)}</span>
                        </p>
                        <button 
                            className="btn btn-primary w-100 fw-semibold" 
                            onClick={() => agregarCarrito(item)}
                        >
                            Agregar 🛒
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Refrigeradores;
