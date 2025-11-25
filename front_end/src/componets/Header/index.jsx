// Header/index.jsx
import './style.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../CartContext';
import CartModal from '../CartModal';
import logo from '../assets/images/hiper+.png';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { getTotalItems } = useCart();

    return (
        <>
            <header className="header" role="banner">
                <div className="header-container">
                    <div className="header-brand">
                        <div className="logo">
                            <img src={logo} alt="Hiper +" className="logo-image" />
                        </div>
                        <div className="brand-info">
                            <h1 className="company-name">Hiper +</h1>
                            <span className="company-tagline">Atacado e Varejo</span>
                        </div>
                    </div>
                    
                    {/* Barra de Busca */}
                    <div className="header-search">
                        <div className="search-container">
                            <input 
                                type="text" 
                                placeholder="Buscar produtos..." 
                                className="search-input"
                            />
                            <button className="search-btn">
                                🔍
                            </button>
                        </div>
                    </div>

                    <div className="header-actions">
                        <Link to="/login" className="action-btn" aria-label="Minha conta">
                            <span className="action-icon">👤</span>
                            <span className="action-text">Conta</span>
                        </Link>
                        
                        <button className="action-btn" aria-label="Meus favoritos">
                            <span className="action-icon">❤️</span>
                            <span className="action-text">Favoritos</span>
                        </button>
                        
                        <button 
                            className="action-btn cart-btn" 
                            aria-label="Carrinho de compras"
                            onClick={() => setIsCartOpen(true)}
                        >
                            <span className="action-icon">🛒</span>
                            <span className="action-text">Carrinho</span>
                            <span className="cart-badge">{getTotalItems()}</span>
                        </button>

                        <button 
                            className="menu-toggle"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Abrir menu"
                        >
                            <span></span>
                            <span></span>
                            <span></span>
                        </button>
                    </div>
                </div>

                <nav className="header-nav">
                    <div className="nav-container">
                        <Link to="/" className="nav-link">Início</Link>
                        <Link to="/produtos" className="nav-link">Produtos</Link>
                        <Link to="/ofertas" className="nav-link highlight">Ofertas</Link>
                        <Link to="/contato" className="nav-link">Contato</Link>
                    </div>
                </nav>

                <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
                    <div className="mobile-nav">
                        <Link to="/" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Início</Link>
                        <Link to="/produtos" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Produtos</Link>
                        <Link to="/ofertas" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Ofertas</Link>
                        <Link to="/contato" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Contato</Link>
                        
                        <div className="mobile-actions">
                            <Link to="/login" className="mobile-action-btn" onClick={() => setIsMenuOpen(false)}>
                                <span className="action-icon">👤</span>
                                Minha Conta
                            </Link>
                            <button className="mobile-action-btn">
                                <span className="action-icon">❤️</span>
                                Favoritos
                            </button>
                            <button 
                                className="mobile-action-btn"
                                onClick={() => {
                                    setIsMenuOpen(false);
                                    setIsCartOpen(true);
                                }}
                            >
                                <span className="action-icon">🛒</span>
                                Carrinho ({getTotalItems()})
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    );
};

export default Header;