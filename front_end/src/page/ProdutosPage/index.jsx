
// pages/ProdutosPage/index.jsx
// Página do catálogo de produtos com busca, filtros e integração ao carrinho e favoritos
import { useState } from 'react';
import Header from '../../componets/Header';
import Footer from '../../componets/Footer';
import { useCart } from '../../contexts/cartcontext';
import { useFavoritos } from '../../contexts/favoritoscontext'; // NOVO
import { produtos, categorias } from '../../data/produtos';
import './style.css';

export default function ProdutosPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('todos');
    const { addToCart } = useCart();
    const { isFavorito, toggleFavorito } = useFavoritos(); // NOVO

    // Função para adicionar ao carrinho
    const handleAddToCart = (produto) => {
        addToCart({
            id: produto.id,
            name: produto.nome,
            price: produto.preco,
            image: produto.imagem,
            unit: produto.unidade
        });
        
        // Feedback visual
        alert(`✅ ${produto.nome} adicionado ao carrinho!`);
    };

    // NOVA FUNÇÃO: Alternar favorito
    const handleToggleFavorito = (produto) => {
        toggleFavorito(produto.id);
    };

    const produtosFiltrados = produtos.filter(produto => {
        const matchCategoria = selectedCategory === 'todos' || produto.categoria === selectedCategory;
        const matchBusca = produto.nome.toLowerCase().includes(searchTerm.toLowerCase());
        return matchCategoria && matchBusca;
    });

    return (
        <>
            <Header />
            <main className="produtos-page">
                <section className="produtos-hero">
                    <div className="hero-content">
                        <h1>📦 Catálogo de Produtos</h1>
                        <p>Qualidade e variedade com mais de 75 produtos para sua família!</p>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <span className="stat-icon">🛍️</span>
                                <span className="stat-text">{produtos.length} Produtos</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">🏷️</span>
                                <span className="stat-text">{categorias.length - 1} Categorias</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">❤️</span>
                                <span className="stat-text">Favoritos</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">💰</span>
                                <span className="stat-text">Melhor Preço</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="produtos-container">
                    <aside className="produtos-sidebar">
                        <div className="search-box">
                            <input
                                type="text"
                                placeholder="Buscar produtos..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                            <span className="search-icon">🔍</span>
                        </div>

                        <div className="categorias">
                            <h3>Categorias</h3>
                            {categorias.map(categoria => (
                                <button
                                    key={categoria.id}
                                    className={`categoria-btn ${selectedCategory === categoria.id ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(categoria.id)}
                                >
                                    {categoria.nome}
                                </button>
                            ))}
                        </div>
                    </aside>

                    <div className="produtos-grid">
                        {produtosFiltrados.length === 0 ? (
                            <div className="no-products">
                                <p>😕 Nenhum produto encontrado</p>
                                <p>Tente buscar por outro termo ou categoria</p>
                            </div>
                        ) : (
                            produtosFiltrados.map(produto => (
                                <div key={produto.id} className={`produto-card ${produto.destaque ? 'destaque' : ''}`}>
                                    {produto.destaque && <div className="badge-destaque">⭐ Destaque</div>}
                                    
                                    {/* NOVO: Botão de favorito */}
                                    <button 
                                        className={`btn-favorito ${isFavorito(produto.id) ? 'favoritado' : ''}`}
                                        onClick={() => handleToggleFavorito(produto)}
                                        title={isFavorito(produto.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}
                                    >
                                        {isFavorito(produto.id) ? '❤️' : '🤍'}
                                    </button>
                                    
                                    <div className="produto-imagem">
                                        <img src={produto.imagem} alt={produto.nome} />
                                    </div>
                                    <div className="produto-info">
                                        <h3 className="produto-nome">{produto.nome}</h3>
                                        <p className="produto-unidade">📦 {produto.unidade}</p>
                                        <p className="produto-preco">💰 R$ {produto.preco.toFixed(2)}</p>
                                        <button 
                                            className="btn-adicionar"
                                            onClick={() => handleAddToCart(produto)}
                                        >
                                            🛒 Adicionar ao Carrinho
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}