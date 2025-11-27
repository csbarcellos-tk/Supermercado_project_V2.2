// pages/FavoritosPage/index.jsx
// Página de favoritos com integração ao carrinho de compras
import { useState, useEffect } from 'react';
import Header from '../../componets/Header';
import Footer from '../../componets/Footer';
import { useCart } from '../../contexts/cartcontext';
import { useFavoritos } from '../../contexts/favoritoscontext';
import { produtos } from '../../data/produtos';
import './style.css';
import { Link } from 'react-router-dom';

export default function FavoritosPage() {
    const [produtosFavoritos, setProdutosFavoritos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const { addToCart } = useCart();
    const { favoritos, toggleFavorito, isFavorito } = useFavoritos();

    // Carregar favoritos do localStorage
    useEffect(() => {
        const carregarFavoritos = () => {
            try {
                const favoritosSalvos = localStorage.getItem('produtosFavoritos');
                if (favoritosSalvos) {
                    const favoritosIds = JSON.parse(favoritosSalvos);
                    const produtosFav = produtos.filter(produto =>
                        favoritosIds.includes(produto.id)
                    );
                    setProdutosFavoritos(produtosFav);
                }
            } catch (error) {
                console.error('Erro ao carregar favoritos:', error);
            } finally {
                setCarregando(false);
            }
        };

        carregarFavoritos();
    }, []);

    // Atualizar lista quando favoritos mudarem
    useEffect(() => {
        const produtosFav = produtos.filter(produto =>
            favoritos.includes(produto.id)
        );
        setProdutosFavoritos(produtosFav);
    }, [favoritos]);

    // Função para remover dos favoritos
    const handleRemoverFavorito = (produtoId, e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        toggleFavorito(produtoId);
    };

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

    if (carregando) {
        return (
            <>
                <Header />
                <main className="favoritos-page">
                    <div className="carregando">
                        <p>📦 Carregando seus produtos favoritos...</p>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="favoritos-page">
                <section className="favoritos-hero">
                    <div className="hero-content">
                        <h1>❤️ Meus Favoritos</h1>
                        <p>Seus produtos preferidos sempre à mão!</p>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <span className="stat-icon">📋</span>
                                <span className="stat-text">{produtosFavoritos.length} {produtosFavoritos.length === 1 ? 'Item' : 'Itens'}</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">💰</span>
                                <span className="stat-text">
                                    Total: R$ {produtosFavoritos.reduce((total, produto) => total + produto.preco, 0).toFixed(2)}
                                </span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">⭐</span>
                                <span className="stat-text">
                                    {produtosFavoritos.filter(p => p.destaque).length} Destaques
                                </span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">🛒</span>
                                <span className="stat-text">Pronto para comprar</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="favoritos-container">
                    {produtosFavoritos.length === 0 ? (
                        <div className="favoritos-vazios">
                            <div className="empty-state">
                                <h2>😔 Nenhum produto favorito</h2>
                                <p>Você ainda não adicionou nenhum produto aos favoritos.</p>
                                <p>Explore nosso catálogo e adicione seus produtos preferidos!</p>
                                <button
                                    className="btn-explorar"
                                    onClick={() => window.location.href = '/produtos'}
                                >
                                     </button>
                                    <Link to="/produtos" style={{ textDecoration: 'none', color: 'inherit' }}>
                                    🛍️ Explorar Produtos
                                    </Link>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="favoritos-grid">
                                {produtosFavoritos.map(produto => (
                                    <div key={produto.id} className={`produto-card ${produto.destaque ? 'destaque' : ''}`}>
                                        {produto.destaque && <div className="badge-destaque">⭐ Destaque</div>}
                                        <div className="produto-imagem">
                                            <img src={produto.imagem} alt={produto.nome} />
                                            <button
                                                className="btn-remover-favorito"
                                                onClick={(e) => handleRemoverFavorito(produto.id, e)}
                                                title="Remover dos favoritos"
                                            >
                                                ❤️
                                            </button>
                                        </div>
                                        <div className="produto-info">
                                            <h3 className="produto-nome">{produto.nome}</h3>
                                            <p className="produto-unidade">📦 {produto.unidade}</p>
                                            <p className="produto-preco">💰 R$ {produto.preco.toFixed(2)}</p>
                                            <div className="produto-actions">
                                                <button
                                                    className="btn-adicionar"
                                                    onClick={() => handleAddToCart(produto)}
                                                >
                                                    🛒 Adicionar ao Carrinho
                                                </button>
                                                <button
                                                    className="btn-remover"
                                                    onClick={(e) => handleRemoverFavorito(produto.id,)}
                                                >
                                                    🗑️ Remover
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="favoritos-actions">
                                <button
                                    className="btn-continuar"
                                    onClick={() => window.location.href = '/produtos'}
                                >
                                    ← Continuar Comprando
                                </button>
                                <button
                                    className="btn-carrinho-grande"
                                    onClick={() => window.location.href = '/carrinho'}
                                >
                                    🛒 Ver Carrinho
                                </button>
                            </div>
                        </>
                    )}
                </section>
            </main>
            <Footer />
        </>
    );
}