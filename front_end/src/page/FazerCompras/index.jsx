// import { useState } from 'react';
// import Header from '../../componets/Header';
// import Footer from '../../componets/Footer';
// import './style.css';

// export default function FazerCompra() {
//     const [carrinho, setCarrinho] = useState([]);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [selectedCategory, setSelectedCategory] = useState('todos');

//     const produtos = [
//         // Grãos e Cereais
//         { id: 1, nome: 'Arroz Tipo 1', categoria: 'grãos', preco: 25.90, unidade: '5kg', imagem: '🍚' },
//         { id: 2, nome: 'Feijão Preto', categoria: 'grãos', preco: 8.50, unidade: '1kg', imagem: '🫘' },
//         { id: 3, nome: 'Feijão Carioca', categoria: 'grãos', preco: 7.90, unidade: '1kg', imagem: '🫘' },
//         { id: 4, nome: 'Lentilha', categoria: 'grãos', preco: 6.50, unidade: '500g', imagem: '🫘' },
        
//         // Óleos e Temperos
//         { id: 5, nome: 'Óleo de Soja', categoria: 'óleos', preco: 6.90, unidade: '900ml', imagem: '🫗' },
//         { id: 6, nome: 'Azeite Extra Virgem', categoria: 'óleos', preco: 24.90, unidade: '500ml', imagem: '🫒' },
//         { id: 7, nome: 'Sal Refinado', categoria: 'temperos', preco: 2.50, unidade: '1kg', imagem: '🧂' },
//         { id: 8, nome: 'Açúcar Refinado', categoria: 'açúcares', preco: 4.20, unidade: '1kg', imagem: '🍬' },
//         { id: 9, nome: 'Açúcar Cristal', categoria: 'açúcares', preco: 3.80, unidade: '1kg', imagem: '🍬' },
        
//         // Bebidas
//         { id: 10, nome: 'Café Torrado', categoria: 'bebidas', preco: 12.90, unidade: '500g', imagem: '☕' },
//         { id: 11, nome: 'Café Solúvel', categoria: 'bebidas', preco: 18.90, unidade: '200g', imagem: '☕' },
//         { id: 12, nome: 'Suco de Laranja', categoria: 'bebidas', preco: 7.90, unidade: '1L', imagem: '🧃' },
//         { id: 13, nome: 'Refrigerante Cola', categoria: 'bebidas', preco: 6.50, unidade: '2L', imagem: '🥤' },
//         { id: 14, nome: 'Água Mineral', categoria: 'bebidas', preco: 2.50, unidade: '1.5L', imagem: '💧' },
        
//         // Laticínios
//         { id: 15, nome: 'Leite Integral', categoria: 'laticínios', preco: 5.50, unidade: '1L', imagem: '🥛' },
//         { id: 16, nome: 'Iogurte Natural', categoria: 'laticínios', preco: 4.90, unidade: '170g', imagem: '🥛' },
//         { id: 17, nome: 'Queijo Mussarela', categoria: 'laticínios', preco: 32.90, unidade: '1kg', imagem: '🧀' },
//         { id: 18, nome: 'Manteiga', categoria: 'laticínios', preco: 8.90, unidade: '200g', imagem: '🧈' },
//         { id: 19, nome: 'Requeijão Cremoso', categoria: 'laticínios', preco: 7.50, unidade: '220g', imagem: '🧈' },
        
//         // Massas e Farinhas
//         { id: 20, nome: 'Macarrão Espaguete', categoria: 'massas', preco: 3.80, unidade: '500g', imagem: '🍝' },
//         { id: 21, nome: 'Macarrão Penne', categoria: 'massas', preco: 3.90, unidade: '500g', imagem: '🍝' },
//         { id: 22, nome: 'Lasanha', categoria: 'massas', preco: 5.50, unidade: '500g', imagem: '🍝' },
//         { id: 23, nome: 'Farinha de Trigo', categoria: 'farinhas', preco: 4.50, unidade: '1kg', imagem: '🌾' },
//         { id: 24, nome: 'Farinha de Mandioca', categoria: 'farinhas', preco: 5.20, unidade: '500g', imagem: '🌾' },
//         { id: 25, nome: 'Fubá', categoria: 'farinhas', preco: 3.80, unidade: '500g', imagem: '🌽' },
        
//         // Carnes e Frios
//         { id: 26, nome: 'Frango Congelado', categoria: 'carnes', preco: 16.90, unidade: '1kg', imagem: '🍗' },
//         { id: 27, nome: 'Carne Bovina Moída', categoria: 'carnes', preco: 28.90, unidade: '1kg', imagem: '🥩' },
//         { id: 28, nome: 'Linguiça Toscana', categoria: 'carnes', preco: 22.90, unidade: '1kg', imagem: '🌭' },
//         { id: 29, nome: 'Presunto Fatiado', categoria: 'frios', preco: 19.90, unidade: '200g', imagem: '🥓' },
//         { id: 30, nome: 'Mortadela', categoria: 'frios', preco: 12.90, unidade: '300g', imagem: '🥓' },
        
//         // Frutas e Verduras
//         { id: 31, nome: 'Banana Nanica', categoria: 'frutas', preco: 5.90, unidade: '1kg', imagem: '🍌' },
//         { id: 32, nome: 'Maçã', categoria: 'frutas', preco: 7.90, unidade: '1kg', imagem: '🍎' },
//         { id: 33, nome: 'Laranja', categoria: 'frutas', preco: 4.90, unidade: '1kg', imagem: '🍊' },
//         { id: 34, nome: 'Tomate', categoria: 'verduras', preco: 6.50, unidade: '1kg', imagem: '🍅' },
//         { id: 35, nome: 'Alface', categoria: 'verduras', preco: 3.50, unidade: 'unid', imagem: '🥬' },
//         { id: 36, nome: 'Cenoura', categoria: 'verduras', preco: 4.20, unidade: '1kg', imagem: '🥕' },
//         { id: 37, nome: 'Batata', categoria: 'verduras', preco: 5.50, unidade: '1kg', imagem: '🥔' },
//         { id: 38, nome: 'Cebola', categoria: 'verduras', preco: 5.90, unidade: '1kg', imagem: '🧅' },
        
//         // Limpeza
//         { id: 39, nome: 'Sabão em Pó', categoria: 'limpeza', preco: 15.90, unidade: '1kg', imagem: '�' },
//         { id: 40, nome: 'Detergente Líquido', categoria: 'limpeza', preco: 2.50, unidade: '500ml', imagem: '�' },
//         { id: 41, nome: 'Água Sanitária', categoria: 'limpeza', preco: 3.90, unidade: '1L', imagem: '🧴' },
//         { id: 42, nome: 'Desinfetante', categoria: 'limpeza', preco: 4.50, unidade: '500ml', imagem: '🧹' },
//         { id: 43, nome: 'Esponja de Limpeza', categoria: 'limpeza', preco: 2.90, unidade: '3 unid', imagem: '🧽' },
        
//         // Biscoitos e Snacks
//         { id: 44, nome: 'Biscoito Cream Cracker', categoria: 'biscoitos', preco: 3.20, unidade: '400g', imagem: '🍪' },
//         { id: 45, nome: 'Biscoito Recheado', categoria: 'biscoitos', preco: 4.50, unidade: '140g', imagem: '🍪' },
//         { id: 46, nome: 'Salgadinho', categoria: 'snacks', preco: 6.90, unidade: '100g', imagem: '🍿' },
//         { id: 47, nome: 'Chocolate ao Leite', categoria: 'snacks', preco: 5.50, unidade: '90g', imagem: '🍫' },
//         { id: 48, nome: 'Pipoca de Microondas', categoria: 'snacks', preco: 3.90, unidade: '100g', imagem: '🍿' },
        
//         // Padaria
//         { id: 49, nome: 'Pão de Forma', categoria: 'padaria', preco: 8.90, unidade: '500g', imagem: '🍞' },
//         { id: 50, nome: 'Pão Francês', categoria: 'padaria', preco: 12.90, unidade: '1kg', imagem: '�' },
//         { id: 51, nome: 'Bolo Caseiro', categoria: 'padaria', preco: 15.90, unidade: 'unid', imagem: '🎂' },
//         { id: 52, nome: 'Torradas', categoria: 'padaria', preco: 6.50, unidade: '150g', imagem: '🍞' },
//     ];

//     const categorias = [
//         { id: 'todos', nome: '🛒 Todos os Produtos', icon: '🛒' },
//         { id: 'grãos', nome: '🍚 Grãos e Cereais', icon: '🍚' },
//         { id: 'óleos', nome: '🫗 Óleos e Azeites', icon: '🫗' },
//         { id: 'temperos', nome: '🧂 Temperos', icon: '🧂' },
//         { id: 'açúcares', nome: '🍬 Açúcares', icon: '🍬' },
//         { id: 'bebidas', nome: '☕ Bebidas', icon: '☕' },
//         { id: 'laticínios', nome: '🥛 Laticínios', icon: '🥛' },
//         { id: 'massas', nome: '🍝 Massas', icon: '🍝' },
//         { id: 'farinhas', nome: '🌾 Farinhas', icon: '🌾' },
//         { id: 'carnes', nome: '🥩 Carnes', icon: '🥩' },
//         { id: 'frios', nome: '🥓 Frios', icon: '🥓' },
//         { id: 'frutas', nome: '🍎 Frutas', icon: '🍎' },
//         { id: 'verduras', nome: '🥬 Verduras e Legumes', icon: '🥬' },
//         { id: 'limpeza', nome: '🧼 Limpeza', icon: '🧼' },
//         { id: 'biscoitos', nome: '🍪 Biscoitos', icon: '🍪' },
//         { id: 'snacks', nome: '🍫 Snacks e Doces', icon: '🍫' },
//         { id: 'padaria', nome: '🍞 Padaria', icon: '🍞' },
//     ];

//     // Função para adicionar produto ao carrinho
//     const adicionarAoCarrinho = (produto) => {
//         console.log('Adicionando produto:', produto.nome);
        
//         setCarrinho(prevCarrinho => {
//             const itemExistente = prevCarrinho.find(item => item.id === produto.id);
            
//             if (itemExistente) {
//                 return prevCarrinho.map(item =>
//                     item.id === produto.id
//                         ? { ...item, quantidade: item.quantidade + 1 }
//                         : item
//                 );
//             } else {
//                 return [...prevCarrinho, { ...produto, quantidade: 1 }];
//             }
//         });
//     };

//     // Função para remover produto do carrinho
//     const removerDoCarrinho = (produtoId) => {
//         console.log('Removendo produto ID:', produtoId);
//         setCarrinho(prevCarrinho => prevCarrinho.filter(item => item.id !== produtoId));
//     };

//     // Função para atualizar quantidade
//     const atualizarQuantidade = (produtoId, novaQuantidade) => {
//         console.log('Atualizando quantidade:', produtoId, novaQuantidade);
        
//         if (novaQuantidade < 1) {
//             removerDoCarrinho(produtoId);
//             return;
//         }
        
//         setCarrinho(prevCarrinho =>
//             prevCarrinho.map(item =>
//                 item.id === produtoId
//                     ? { ...item, quantidade: novaQuantidade }
//                     : item
//             )
//         );
//     };

//     // Calcular total do carrinho
//     const calcularTotal = () => {
//         return carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
//     };

//     // Filtrar produtos
//     const produtosFiltrados = produtos.filter(produto => {
//         const matchCategoria = selectedCategory === 'todos' || produto.categoria === selectedCategory;
//         const matchBusca = produto.nome.toLowerCase().includes(searchTerm.toLowerCase());
//         return matchCategoria && matchBusca;
//     });

//     // Função para finalizar compra
//     const finalizarCompra = () => {
//         if (carrinho.length === 0) {
//             alert('Seu carrinho está vazio!');
//             return;
//         }
        
//         const total = calcularTotal();
//         alert(`Compra finalizada com sucesso!\nTotal: R$ ${total.toFixed(2)}\nObrigado pela preferência!`);
        
//         // Limpar carrinho após finalizar compra
//         setCarrinho([]);
//     };

//     return (
//         <>
//             <Header />
//             <main className="fazer-compra-page">
//                 <section className="compra-hero">
//                     <div className="hero-content">
//                         <h1>🛒 Fazer Compra Online</h1>
//                         <p>Escolha entre mais de 50 produtos frescos e de qualidade!</p>
//                         <div className="hero-stats">
//                             <div className="stat-item">
//                                 <span className="stat-icon">📦</span>
//                                 <span className="stat-text">{produtos.length} Produtos</span>
//                             </div>
//                             <div className="stat-item">
//                                 <span className="stat-icon">🏷️</span>
//                                 <span className="stat-text">{categorias.length - 1} Categorias</span>
//                             </div>
//                             <div className="stat-item">
//                                 <span className="stat-icon">🚚</span>
//                                 <span className="stat-text">Entrega Rápida</span>
//                             </div>
//                         </div>
//                     </div>
//                 </section>

//                 <section className="compra-container">
//                     <aside className="produtos-sidebar">
//                         <div className="search-box">
//                             <input
//                                 type="text"
//                                 placeholder="Buscar produtos..."
//                                 value={searchTerm}
//                                 onChange={(e) => setSearchTerm(e.target.value)}
//                                 className="search-input"
//                             />
//                             <span className="search-icon">🔍</span>
//                         </div>

//                         <div className="categorias">
//                             <h3>Categorias</h3>
//                             {categorias.map(categoria => (
//                                 <button
//                                     key={categoria.id}
//                                     className={`categoria-btn ${selectedCategory === categoria.id ? 'active' : ''}`}
//                                     onClick={() => setSelectedCategory(categoria.id)}
//                                 >
//                                     {categoria.nome}
//                                 </button>
//                             ))}
//                         </div>
//                     </aside>

//                     <div className="compra-content">
//                         <div className="produtos-section">
//                             <h2>Produtos Disponíveis ({produtosFiltrados.length})</h2>
//                             <div className="produtos-grid">
//                                 {produtosFiltrados.map(produto => {
//                                     const itemNoCarrinho = carrinho.find(item => item.id === produto.id);
                                    
//                                     return (
//                                         <div key={produto.id} className="produto-card">
//                                             <div className="produto-imagem">{produto.imagem}</div>
//                                             <div className="produto-info">
//                                                 <h3 className="produto-nome">{produto.nome}</h3>
//                                                 <p className="produto-unidade">{produto.unidade}</p>
//                                                 <p className="produto-preco">R$ {produto.preco.toFixed(2)}</p>
//                                                 <button 
//                                                     className={`btn-adicionar ${itemNoCarrinho ? 'no-carrinho' : ''}`}
//                                                     onClick={() => adicionarAoCarrinho(produto)}
//                                                 >
//                                                     {itemNoCarrinho ? `✓ No Carrinho (${itemNoCarrinho.quantidade})` : 'Adicionar ao Carrinho'}
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     );
//                                 })}
//                             </div>
//                         </div>

//                         <aside className="carrinho-section">
//                             <div className="carrinho-card">
//                                 <h3>🛒 Meu Carrinho ({carrinho.length})</h3>
                                
//                                 {carrinho.length === 0 ? (
//                                     <p className="carrinho-vazio">Seu carrinho está vazio</p>
//                                 ) : (
//                                     <>
//                                         <div className="carrinho-items">
//                                             {carrinho.map(item => (
//                                                 <div key={item.id} className="carrinho-item">
//                                                     <div className="item-info">
//                                                         <span className="item-nome">{item.nome}</span>
//                                                         <span className="item-unidade">{item.unidade}</span>
//                                                         <span className="item-preco">R$ {item.preco.toFixed(2)}</span>
//                                                     </div>
//                                                     <div className="item-controles">
//                                                         <button 
//                                                             className="btn-quantidade"
//                                                             onClick={() => atualizarQuantidade(item.id, item.quantidade - 1)}
//                                                         >
//                                                             -
//                                                         </button>
//                                                         <span className="quantidade">{item.quantidade}</span>
//                                                         <button 
//                                                             className="btn-quantidade"
//                                                             onClick={() => atualizarQuantidade(item.id, item.quantidade + 1)}
//                                                         >
//                                                             +
//                                                         </button>
//                                                         <button 
//                                                             className="btn-remover"
//                                                             onClick={() => removerDoCarrinho(item.id)}
//                                                             title="Remover item"
//                                                         >
//                                                             🗑️
//                                                         </button>
//                                                     </div>
//                                                     <div className="item-subtotal">
//                                                         Subtotal: R$ {(item.preco * item.quantidade).toFixed(2)}
//                                                     </div>
//                                                 </div>
//                                             ))}
//                                         </div>
                                        
//                                         <div className="carrinho-total">
//                                             <strong>Total: R$ {calcularTotal().toFixed(2)}</strong>
//                                         </div>
                                        
//                                         <button 
//                                             className="btn-finalizar"
//                                             onClick={finalizarCompra}
//                                         >
//                                             Finalizar Compra
//                                         </button>
//                                     </>
//                                 )}
//                             </div>
//                         </aside>
//                     </div>
//                 </section>
//             </main>
//             <Footer />
//         </>
//     );
// }