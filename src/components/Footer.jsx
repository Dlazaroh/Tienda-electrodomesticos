import React from 'react';

function Footer() {
    return (
        <footer className="bg-dark text-light pt-5 pb-3 mt-5 border-top">
            <div className="container">
                <div className="row row-cols-1 row-cols-md-3 g-4 text-center text-md-start">
                    
                    {/* COLUMNA 1: Identidad de la Tienda */}
                    <div className="col">
                        <h5 className="fw-bold text-uppercase text-primary mb-3">
                            Electric Shop
                        </h5>
                        <p className="text-secondary small">
                            Tu tienda de confianza para equipar el hogar con la mejor línea blanca y tecnología de punta.
                        </p>
                    </div>

                    {/* COLUMNA 2: Información de Contacto */}
                    <div className="col">
                        <h5 className="fw-bold text-uppercase mb-3 fs-6 text-white-50">
                            Contacto
                        </h5>
                        <ul className="list-unstyled text-secondary small lh-lg">
                            <li>📧 info@electricshop.com</li>
                            <li>📞 1234-5678</li>
                            <li>📍 Calle 123, Ciudad de Guatemala</li>
                        </ul>
                    </div>

                    {/* COLUMNA 3: Redes Sociales */}
                    <div className="col">
                        <h5 className="fw-bold text-uppercase mb-3 fs-6 text-white-50">
                            Síguenos
                        </h5>
                        <ul className="list-unstyled text-secondary small lh-lg">
                            <li>
                                <a href="#" className="text-decoration-none text-secondary hover-primary">
                                    📘 Facebook: @electricShop
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-decoration-none text-secondary hover-primary">
                                    📱 X / Twitter: @electricShop
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-decoration-none text-secondary hover-primary">
                                    📷 Instagram: @electricShop
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Línea divisoria inferior para los derechos de autor */}
                <hr className="border-secondary my-4" />

                <div className="row">
                    <div className="col text-center">
                        <p className="text-secondary small mb-0">
                            &copy; 2026 Electric Shop. Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
