import './style.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="header" role="banner">
            <div className="header-container">
                <div className="header-brand">
                    <div className="logo">
                        🛒
                    </div>
                    <div className="brand-info">
                        <h1 className="company-name">CD de Sabá</h1>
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
                    
                    <button className="action-btn cart-btn" aria-label="Carrinho de compras">
                        <span className="action-icon">🛒</span>
                        <span className="action-text">Carrinho</span>
                        <span className="cart-badge">0</span>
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
                    <Link to="/" className="mobile-link">Início</Link>
                    <Link to="/produtos" className="mobile-link">Produtos</Link>
                    <Link to="/ofertas" className="mobile-link">Ofertas</Link>
                    <Link to="/contato" className="mobile-link">Contato</Link>
                    
                    <div className="mobile-actions">
                        <Link to="/login" className="mobile-action-btn">
                            <span className="action-icon">👤</span>
                            Minha Conta
                        </Link>
                        <button className="mobile-action-btn">
                            <span className="action-icon">❤️</span>
                            Favoritos
                        </button>
                        <button className="mobile-action-btn">
                            <span className="action-icon">🛒</span>
                            Carrinho (0)
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;