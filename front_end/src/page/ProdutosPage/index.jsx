import { useState } from 'react';
import Header from '../../componets/Header';
import Footer from '../../componets/Footer';
import './style.css';

export default function ProdutosPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('todos');

    const produtos = [
        { id: 1, nome: 'Arroz Tipo 1', categoria: 'grãos', preco: 25.90, unidade: '5kg', imagem: '🌾' },
        { id: 2, nome: 'Feijão Preto', categoria: 'grãos', preco: 8.50, unidade: '1kg', imagem: '🫘' },
        { id: 3, nome: 'Óleo de Soja', categoria: 'óleos', preco: 6.90, unidade: '900ml', imagem: '🫗' },
        { id: 4, nome: 'Açúcar Refinado', categoria: 'açúcares', preco: 4.20, unidade: '1kg', imagem: '🧂' },
        { id: 5, nome: 'Café Torrado', categoria: 'bebidas', preco: 12.90, unidade: '500g', imagem: '☕' },
        { id: 6, nome: 'Leite Integral', categoria: 'laticínios', preco: 5.50, unidade: '1L', imagem: '🥛' },
        { id: 7, nome: 'Macarrão Espaguete', categoria: 'massas', preco: 3.80, unidade: '500g', imagem: '🍝' },
        { id: 8, nome: 'Farinha de Trigo', categoria: 'farinhas', preco: 4.50, unidade: '1kg', imagem: '🌾' },
        { id: 9, nome: 'Sabão em Pó', categoria: 'limpeza', preco: 15.90, unidade: '1kg', imagem: '🧴' },
        { id: 10, nome: 'Detergente Líquido', categoria: 'limpeza', preco: 2.50, unidade: '500ml', imagem: '🧽' },
        { id: 11, nome: 'Biscoito Cream Cracker', categoria: 'biscoitos', preco: 3.20, unidade: '400g', imagem: '🍪' },
        { id: 12, nome: 'Suco de Laranja', categoria: 'bebidas', preco: 7.90, unidade: '1L', imagem: '🧃' },
    ];

    const categorias = [
        { id: 'todos', nome: 'Todos os Produtos' },
        { id: 'grãos', nome: 'Grãos e Cereais' },
        { id: 'óleos', nome: 'Óleos' },
        { id: 'açúcares', nome: 'Açúcares' },
        { id: 'bebidas', nome: 'Bebidas' },
        { id: 'laticínios', nome: 'Laticínios' },
        { id: 'massas', nome: 'Massas' },
        { id: 'farinhas', nome: 'Farinhas' },
        { id: 'limpeza', nome: 'Limpeza' },
        { id: 'biscoitos', nome: 'Biscoitos' },
    ];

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
                        <h1>Nossos Produtos</h1>
                        <p>Qualidade e variedade para sua família</p>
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
                        {produtosFiltrados.map(produto => (
                            <div key={produto.id} className="produto-card">
                                <div className="produto-imagem">{produto.imagem}</div>
                                <div className="produto-info">
                                    <h3 className="produto-nome">{produto.nome}</h3>
                                    <p className="produto-unidade">{produto.unidade}</p>
                                    <p className="produto-preco">R$ {produto.preco.toFixed(2)}</p>
                                    <button className="btn-adicionar">Adicionar ao Carrinho</button>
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
