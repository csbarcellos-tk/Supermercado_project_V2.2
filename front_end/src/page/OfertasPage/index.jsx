// front_end/src/page/OfertasPage/index.jsx
// Página de ofertas com produtos em promoção e filtros por categoria
import { useState, useMemo } from 'react';
import Header from '../../componets/Header';
import Footer from '../../componets/Footer';
import { getProdutosEmOferta } from '../../data/produtos';
import './style.css';

export default function OfertasPage() {
    const [filtroCategoria, setFiltroCategoria] = useState('todas');
    
    // Pega produtos em oferta do arquivo centralizado
    const todasOfertas = useMemo(() => getProdutosEmOferta(), []);
    
    // Categoriza as ofertas por tipo de desconto
    const ofertas = useMemo(() => todasOfertas.map(produto => {
        let categoria = 'dia';
        let estoque = undefined;
        
        if (produto.desconto >= 30) {
            categoria = 'super';
            estoque = 'limitado';
        } else if (produto.desconto >= 24 && produto.desconto < 30) {
            categoria = 'especial';
        } else if (produto.desconto >= 20 && produto.desconto < 24) {
            categoria = 'dia';
        }
        
        // Alguns produtos específicos são relâmpago
        if ([24, 27, 74, 42, 48].includes(produto.id)) {
            categoria = 'relampago';
            estoque = 'limitado';
        }
        
        // Alguns produtos de limpeza são categoria limpeza
        if (produto.categoria === 'limpeza') {
            categoria = 'limpeza';
        }
        
        // Produtos de padaria
        if (produto.categoria === 'padaria') {
            categoria = 'padaria';
        }
        
        return {
            ...produto,
            categoriaOferta: categoria,
            precoOferta: produto.preco,
            estoque
        };
    }), [todasOfertas]);

    /* Ofertas agora vêm do arquivo centralizado produtos.jsx */

    return (
        <>
            <Header />
            <main className="ofertas-page">
                <section className="ofertas-hero">
                    <div className="hero-content">
                        <h1>🔥 Ofertas Imperdíveis</h1>
                        <p>Aproveite nossos preços especiais com até 36% de desconto!</p>
                        <div className="hero-stats">
                            <div className="stat-item">
                                <span className="stat-icon">🎯</span>
                                <span className="stat-text">{ofertas.length} Ofertas Ativas</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">💰</span>
                                <span className="stat-text">Até 36% OFF</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">⏰</span>
                                <span className="stat-text">Por Tempo Limitado</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-icon">🚚</span>
                                <span className="stat-text">Frete Grátis*</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="ofertas-container">
                    <div className="ofertas-info">
                        <div className="info-card">
                            <span className="info-icon">⏰</span>
                            <h3>Ofertas Limitadas</h3>
                            <p>Válidas até o fim do estoque</p>
                        </div>
                        <div className="info-card">
                            <span className="info-icon">🎯</span>
                            <h3>Melhores Preços</h3>
                            <p>Garantia do menor preço</p>
                        </div>
                        <div className="info-card">
                            <span className="info-icon">🚚</span>
                            <h3>Entrega Grátis</h3>
                            <p>Acima de R$ 100,00</p>
                        </div>
                        <div className="info-card">
                            <span className="info-icon">💳</span>
                            <h3>Parcelamento</h3>
                            <p>Em até 3x sem juros</p>
                        </div>
                    </div>

                    <div className="filtros-ofertas">
                        <h3>🏷️ Filtrar por Tipo:</h3>
                        <div className="filtros-buttons">
                            <button 
                                className={`filtro-btn ${filtroCategoria === 'todas' ? 'active' : ''}`}
                                onClick={() => setFiltroCategoria('todas')}
                            >
                                🛒 Todas as Ofertas
                            </button>
                            <button 
                                className={`filtro-btn ${filtroCategoria === 'super' ? 'active' : ''}`}
                                onClick={() => setFiltroCategoria('super')}
                            >
                                🔥 Super Ofertas (30%+)
                            </button>
                            <button 
                                className={`filtro-btn ${filtroCategoria === 'especial' ? 'active' : ''}`}
                                onClick={() => setFiltroCategoria('especial')}
                            >
                                ⭐ Ofertas Especiais
                            </button>
                            <button 
                                className={`filtro-btn ${filtroCategoria === 'dia' ? 'active' : ''}`}
                                onClick={() => setFiltroCategoria('dia')}
                            >
                                📅 Ofertas do Dia
                            </button>
                            <button 
                                className={`filtro-btn ${filtroCategoria === 'relampago' ? 'active' : ''}`}
                                onClick={() => setFiltroCategoria('relampago')}
                            >
                                ⚡ Ofertas Relâmpago
                            </button>
                        </div>
                    </div>

                    <div className="ofertas-grid">
                        {ofertas
                            .filter(oferta => filtroCategoria === 'todas' || oferta.categoriaOferta === filtroCategoria)
                            .map(oferta => {
                                const economia = oferta.precoAntigo - oferta.precoOferta;
                                return (
                                    <div key={oferta.id} className={`oferta-card ${oferta.categoriaOferta}`}>
                                        <div className="badges">
                                            <div className="desconto-badge">-{oferta.desconto}%</div>
                                            {oferta.estoque === 'limitado' && (
                                                <div className="estoque-badge">⚠️ Limitado</div>
                                            )}
                                            {oferta.categoriaOferta === 'super' && (
                                                <div className="categoria-badge super">🔥 SUPER</div>
                                            )}
                                            {oferta.categoriaOferta === 'relampago' && (
                                                <div className="categoria-badge relampago">⚡ RELÂMPAGO</div>
                                            )}
                                        </div>
                                        <div className="oferta-imagem">
                                            <img src={oferta.imagem} alt={oferta.nome} />
                                        </div>
                                        <div className="oferta-info">
                                            <h3 className="oferta-nome">{oferta.nome}</h3>
                                            <p className="oferta-unidade">📦 {oferta.unidade}</p>
                                            <div className="precos">
                                                <span className="preco-antigo">De: R$ {oferta.precoAntigo.toFixed(2)}</span>
                                                <span className="preco-oferta">Por: R$ {oferta.precoOferta.toFixed(2)}</span>
                                            </div>
                                            <p className="economia">💰 Economize R$ {economia.toFixed(2)}</p>
                                            <button className="btn-comprar">🛒 Aproveitar Oferta</button>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
