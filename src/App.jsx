import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Lavadoras from './components/Lavadoras';
import Estufas from './components/Estufas';
import Refrigeradores from './components/Refrigeradores';
import productos from './data/productos.js';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  const [carrito, setCarrito] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState('Estufas');
  const [showCart, setShowCart] = useState(false);

  const agregarCarrito = (item) => {
    setCarrito([...carrito, item]);
    setShowCart(true);
  };

  const eliminarCarrito = (id) => {
    const nuevoCarrito = carrito.filter((item) => item.id !== id);
    setCarrito(nuevoCarrito);
  };

  const electrodomesticoFiltrado = productos.filter((item) => item.categoria === categoriaActiva);

  return (
    <>
      <Header 
        setCategoriaActiva={setCategoriaActiva} 
        carrito={carrito} 
        eliminarCarrito={eliminarCarrito}
        showCart={showCart}
        setShowCart={setShowCart}
      />

      <div className="container my-4">
        <h2 className="text-center p-4 mb-4 fw-bold text-dark fs-3 fs-md-2 border-bottom pb-2">
          Catálogo de {categoriaActiva}
        </h2>
        
        <main className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {electrodomesticoFiltrado.map((item) => {
            if (categoriaActiva === 'Estufas') {
              return <Estufas key={item.id} item={item} agregarCarrito={agregarCarrito} />;
            }
            if (categoriaActiva === 'Refrigeradores') {
              return <Refrigeradores key={item.id} item={item} agregarCarrito={agregarCarrito} />;
            }
            if (categoriaActiva === 'Lavadoras') {
              return <Lavadoras key={item.id} item={item} agregarCarrito={agregarCarrito} />;
            }
            return null;
          })}
        </main>

        {electrodomesticoFiltrado.length === 0 && (
          <div className="text-center my-5 py-5 text-muted">
            <p className="fs-5">No hay productos disponibles en esta categoría de momento.</p>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default App;
