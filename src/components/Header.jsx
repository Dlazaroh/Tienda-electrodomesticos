import { useState } from 'react';
import { Navbar, Container, Offcanvas, Nav, Button, Badge } from 'react-bootstrap';
import { IoMdMenu, IoMdClose, IoMdCart } from 'react-icons/io';
import { TbFridge } from "react-icons/tb";
import { GiGasStove } from "react-icons/gi";
import { LuWashingMachine } from "react-icons/lu";
import Carrito from './Carrito';

function Header({ setCategoriaActiva, carrito = [], eliminarCarrito, showCart, setShowCart }) {
    const [showMenu, setShowMenu] = useState(false);

    const handleCloseMenu = () => setShowMenu(false);
    const handleShowMenu = () => setShowMenu(true);

    const handleCloseCart = () => setShowCart(false);
    const handleShowCart = () => setShowCart(true);

    const manejadorCategoria = (categoria) => {
        setCategoriaActiva(categoria);
        handleCloseMenu();
    };

    return (
        <Navbar 
            bg="light" 
            expand="lg" 
            className="bg-body-tertiary border-bottom py-2 shadow-sm sticky-top z-3"
            style={{ 
                transform: 'translateZ(0)', 
                WebkitTransform: 'translateZ(0)',
                willChange: 'transform',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden'
            }}
        >
            <Container fluid className="d-flex align-items-center justify-content-between">
                
                <button className="btn border-0 d-lg-none p-2 order-1" type="button" onClick={handleShowMenu}>
                    <IoMdMenu size={32} className="text-dark" />
                </button>

                <Navbar.Brand href="#" className="d-flex align-items-center gap-2 m-0 order-2 order-lg-1">
                    <img src="/logo-electric-shop.png" alt="Logo" width="60" height="60" className="object-fit-contain" />
                    <span className="fw-bold fs-5 fs-sm-4">Electric Shop</span>
                </Navbar.Brand>
                
                <div className="d-none d-lg-flex ms-auto order-lg-2">
                    <ul className="navbar-nav d-flex flex-row gap-3">
                        <li className="nav-item">
                            <button className="nav-link fw-semibold btn border-0 bg-transparent px-2 py-2 d-flex align-items-center gap-2 text-dark" onClick={() => setCategoriaActiva('Estufas')}>
                                <GiGasStove size={20} className="text-secondary" /> <span>Estufas</span>
                            </button>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link fw-semibold btn border-0 bg-transparent px-2 py-2 d-flex align-items-center gap-2 text-dark" onClick={() => setCategoriaActiva('Refrigeradores')}>
                                <TbFridge size={20} className='text-secondary' /> <span>Refrigeradores</span>
                            </button>
                        </li>
                        <li className="nav-item">
                            <button className="nav-link fw-semibold btn border-0 bg-transparent px-2 py-2 d-flex align-items-center gap-2 text-dark" onClick={() => setCategoriaActiva('Lavadoras')}>
                                <LuWashingMachine size={20} className='text-secondary' /> <span>Lavadoras</span>
                            </button>
                        </li>
                    </ul>
                </div>

                <Button variant="outline-light" onClick={handleShowCart} className="position-relative p-2 border-0 d-flex align-items-center order-3 ms-lg-3">
                    <IoMdCart size={32} className="text-dark" />
                    {carrito.length > 0 && (
                        <Badge bg="danger" pill className="position-absolute top-0 start-100 translate-middle" style={{ fontSize: '0.75rem' }}>
                            {carrito.length}
                        </Badge>
                    )}
                </Button>

                <Offcanvas show={showMenu} onHide={handleCloseMenu} placement="start" className="d-lg-none bg-body-tertiary">
                    <Offcanvas.Header className="border-bottom d-flex justify-content-between align-items-center py-3">
                        <Offcanvas.Title className="fw-bold fs-5">Categorías</Offcanvas.Title>
                        <button className="btn border-0 p-1" type="button" onClick={handleCloseMenu}><IoMdClose size={32} className="text-dark" /></button>
                    </Offcanvas.Header>
                    <Offcanvas.Body className="p-3">
                        <Nav className="flex-column gap-2">
                            <button className="nav-link w-100 text-start fw-semibold btn border-0 bg-transparent px-2 py-2 d-flex align-items-center gap-2 text-dark" onClick={() => manejadorCategoria('Estufas')}>
                                <GiGasStove size={22} className="text-secondary" /> <span>Estufas</span>
                            </button>
                            <button className="nav-link w-100 text-start fw-semibold btn border-0 bg-transparent px-2 py-2 d-flex align-items-center gap-2 text-dark" onClick={() => manejadorCategoria('Refrigeradores')}>
                                <TbFridge size={22} className='text-secondary' /> <span>Refrigeradores</span>
                            </button>
                            <button className="nav-link w-100 text-start fw-semibold btn border-0 bg-transparent px-2 py-2 d-flex align-items-center gap-2 text-dark" onClick={() => manejadorCategoria('Lavadoras')}>
                                <LuWashingMachine size={22} className='text-secondary' /> <span>Lavadoras</span>
                            </button>
                        </Nav>
                    </Offcanvas.Body>
                </Offcanvas>

                <Offcanvas show={showCart} onHide={handleCloseCart} placement="end" className="bg-light" style={{ maxWidth: '440px', width: '100%' }}>
                    <Offcanvas.Header className="border-bottom d-flex justify-content-between align-items-center py-3">
                        <Offcanvas.Title className="fw-bold fs-4 d-flex align-items-center gap-2">
                            <span>Carrito 🛒</span>
                            <Badge bg="primary" pill style={{ fontSize: '1rem' }}>{carrito.length}</Badge>
                        </Offcanvas.Title>
                        <button className="btn border-0 p-1" type="button" onClick={handleCloseCart}><IoMdClose size={32} className="text-dark" /></button>
                    </Offcanvas.Header>
                    <Offcanvas.Body className="p-0">
                        <Carrito carrito={carrito} eliminarCarrito={eliminarCarrito} />
                    </Offcanvas.Body>
                </Offcanvas>

            </Container>
        </Navbar>
    );
}

export default Header;