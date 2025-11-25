// components/Header/index.jsx
import './style.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../contexts/cartcontext';
import { useFavoritos } from '../../contexts/favoritoscontext';
import { useTheme } from '../../contexts/ThemeContext';
import CartModal from './CartModal';
import logo from '../../assets/imagens/Hiper.png';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { getTotalItems } = useCart();
    const { favoritos } = useFavoritos();
    const { theme, toggleTheme } = useTheme();

    return (
        <>
            <header className="header" role="banner">
                <div className="header-container">
                    <div className="header-brand">
                        <Link to="/" className="logo-link">
                            <div className="logo">
                                <img src={logo} alt="Hiper +" className="logo-image" />
                            </div>
                            <div className="brand-info">
                                <h1 className="company-name">Hiper +</h1>
                                <span className="company-tagline">Atacado e Varejo</span>
                            </div>
                        </Link>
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
                        {/* Botão Dark Mode */}
                        <button 
                            className="action-btn theme-toggle" 
                            onClick={toggleTheme}
                            aria-label="Alternar tema"
                        >
                            <span className="action-icon">{theme === 'light' ? '🌙' : '☀️'}</span>
                            <span className="action-text">{theme === 'light' ? 'Dark' : 'Light'}</span>
                        </button>

                        <Link to="/login" className="action-btn" aria-label="Minha conta">
                            <span className="action-icon">👤</span>
                            <span className="action-text">Conta</span>
                        </Link>
                        
                        {/* ATUALIZADO: Link para página de favoritos */}
                        <Link 
                            to="/favoritos" 
                            className="action-btn favoritos-btn" 
                            aria-label="Meus favoritos"
                        >
                            <span className="action-icon">❤️</span>
                            <span className="action-text">Favoritos</span>
                            {/* NOVO: Badge com contador de favoritos */}
                            {favoritos.length > 0 && (
                                <span className="favoritos-badge">{favoritos.length}</span>
                            )}
                        </Link>
                        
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
                        <Link to="/ofertas" className="nav-link">Ofertas</Link>
                        {/* NOVO: Link para favoritos no menu principal */}
                       
                        <Link to="/contato" className="nav-link">Contato</Link>
                    </div>
                </nav>

                {/* Menu Mobile */}
                <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`}>
                    <div className="mobile-nav">
                        <Link to="/" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Início</Link>
                        <Link to="/produtos" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Produtos</Link>
                        <Link to="/ofertas" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Ofertas</Link>
                        {/* NOVO: Link para favoritos no menu mobile */}
                        <Link to="/favoritos" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
                            ❤️ Favoritos {favoritos.length > 0 && `(${favoritos.length})`}
                        </Link>
                        <Link to="/contato" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Contato</Link>
                        
                        <div className="mobile-actions">
                            <Link to="/login" className="mobile-action-btn" onClick={() => setIsMenuOpen(false)}>
                                <span className="action-icon">👤</span>
                                Minha Conta
                            </Link>
                            {/* ATUALIZADO: Link para favoritos */}
                            <Link 
                                to="/favoritos" 
                                className="mobile-action-btn"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <span className="action-icon">❤️</span>
                                Favoritos {favoritos.length > 0 && `(${favoritos.length})`}
                            </Link>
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

            {/* Modal do Carrinho */}
            <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    );
};

export default Header;