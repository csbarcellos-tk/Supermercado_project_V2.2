import Header from '../../componets/Header';
import Footer from '../../componets/Footer';
import './style.css';

export default function OfertasPage() {
    const ofertas = [
        { id: 1, nome: 'Arroz Tipo 1', precoAntigo: 29.90, precoOferta: 25.90, desconto: 13, unidade: '5kg', imagem: '🌾' },
        { id: 2, nome: 'Feijão Preto', precoAntigo: 10.50, precoOferta: 8.50, desconto: 19, unidade: '1kg', imagem: '🫘' },
        { id: 3, nome: 'Óleo de Soja', precoAntigo: 8.90, precoOferta: 6.90, desconto: 22, unidade: '900ml', imagem: '🫗' },
        { id: 4, nome: 'Café Torrado', precoAntigo: 15.90, precoOferta: 12.90, desconto: 19, unidade: '500g', imagem: '☕' },
        { id: 5, nome: 'Sabão em Pó', precoAntigo: 19.90, precoOferta: 15.90, desconto: 20, unidade: '1kg', imagem: '🧴' },
        { id: 6, nome: 'Macarrão Espaguete', precoAntigo: 4.50, precoOferta: 3.80, desconto: 16, unidade: '500g', imagem: '🍝' },
        { id: 7, nome: 'Biscoito Cream Cracker', precoAntigo: 4.20, precoOferta: 3.20, desconto: 24, unidade: '400g', imagem: '🍪' },
        { id: 8, nome: 'Suco de Laranja', precoAntigo: 9.90, precoOferta: 7.90, desconto: 20, unidade: '1L', imagem: '🧃' },
    ];

    return (
        <>
            <Header />
            <main className="ofertas-page">
                <section className="ofertas-hero">
                    <div className="hero-content">
                        <h1>🔥 Ofertas Imperdíveis</h1>
                        <p>Aproveite nossos preços especiais com até 24% de desconto!</p>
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
                    </div>

                    <div className="ofertas-grid">
                        {ofertas.map(oferta => (
                            <div key={oferta.id} className="oferta-card">
                                <div className="desconto-badge">-{oferta.desconto}%</div>
                                <div className="oferta-imagem">{oferta.imagem}</div>
                                <div className="oferta-info">
                                    <h3 className="oferta-nome">{oferta.nome}</h3>
                                    <p className="oferta-unidade">{oferta.unidade}</p>
                                    <div className="precos">
                                        <span className="preco-antigo">R$ {oferta.precoAntigo.toFixed(2)}</span>
                                        <span className="preco-oferta">R$ {oferta.precoOferta.toFixed(2)}</span>
                                    </div>
                                    <button className="btn-comprar">Aproveitar Oferta</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
