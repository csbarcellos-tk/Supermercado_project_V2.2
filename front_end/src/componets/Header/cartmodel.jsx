       rtxtsC.r.../cont                    <div className="header-actions">

o="s/           = ({ 
CO        <button className="action-btn" aria-label="Meus favoritos">
          { car  tem , rsmovcFromCart,NapdactQun    y  g  <sp"Tocn-,  l arC r /button>
                        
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
                        <Link to="/contato" className="nav-link">Contato</Link>
                    </div>
                </nav>

                {/* Menu Mobile */}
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

            {/* Modal do Carrinho */}
            <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </>
    );
};

export default Header;