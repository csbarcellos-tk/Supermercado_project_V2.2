// src/pages/CarrinhoPage/index.jsx
// Página do carrinho de compras com gerenciamento de itens e resumo do pedido
import { useCart } from '../../contexts/cartcontext';
import { Link } from 'react-router-dom';
import Header from '../../componets/Header';
import Footer from '../../componets/Footer';
import './style.css';

export default function CarrinhoPage() {
    const { 
        cartItems, 
        removeFromCart, 
        updateQuantity, 
        clearCart, 
        getCartTotal,
        getTotalItems 
    } = useCart();

    const handleFinalizarCompra = () => {
        if (cartItems.length === 0) {
            alert('Seu carrinho está vazio!');
            return;
        }
        alert('Compra finalizada com sucesso! Obrigado pela preferência!');
        clearCart();
    };

    return (
        <>
            <Header />
            <main className="carrinho-page">
                <div className="carrinho-container">
                    <div className="carrinho-header">
                        <h1>🛒 Meu Carrinho</h1>
                        <p>{getTotalItems()} {getTotalItems() === 1 ? 'item' : 'itens'} no carrinho</p>
                    </div>

                    {cartItems.length === 0 ? (
                        <div className="carrinho-vazio">
                            <div className="empty-state">
                                <span className="empty-icon">🛒</span>
                                <h2>Seu carrinho está vazio</h2>
                                <p>Que tal adicionar alguns produtos incríveis?</p>
                                <Link to="/produtos" className="btn-continuar-comprando">
                                    Continuar Comprando
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="carrinho-content">
                            <div className="carrinho-items">
                                {cartItems.map(item => (
                                    <div key={item.id} className="carrinho-item">
                                        <div className="item-image">
                                            <span className="item-emoji">{item.image}</span>
                                        </div>
                                        
                                        <div className="item-info">
                                            <h3 className="item-nome">{item.name}</h3>
                                            <p className="item-unidade">{item.unit}</p>
                                            <p className="item-preco-unitario">
                                                R$ {item.price.toFixed(2)} cada
                                            </p>
                                        </div>

                                        <div className="item-controles">
                                            <div className="quantidade-controle">
                                                <button 
                                                    className="btn-quantidade"
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                >
                                                    -
                                                </button>
                                                <span className="quantidade">{item.quantity}</span>
                                                <button 
                                                    className="btn-quantidade"
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <div className="item-total">
                                                R$ {(item.price * item.quantity).toFixed(2)}
                                            </div>

                                            <button 
                                                className="btn-remover"
                                                onClick={() => removeFromCart(item.id)}
                                                aria-label="Remover item"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="carrinho-resumo">
                                <div className="resumo-header">
                                    <h3>Resumo do Pedido</h3>
                                </div>
                                
                                <div className="resumo-detalhes">
                                    <div className="resumo-linha">
                                        <span>Subtotal ({getTotalItems()} itens):</span>
                                        <span>R$ {getCartTotal().toFixed(2)}</span>
                                    </div>
                                    <div className="resumo-linha">
                                        <span>Frete:</span>
                                        <span className="frete-gratis">Grátis</span>
                                    </div>
                                    <div className="resumo-linha desconto">
                                        <span>Desconto:</span>
                                        <span>- R$ 0,00</span>
                                    </div>
                                    <div className="resumo-total">
                                        <strong>Total:</strong>
                                        <strong>R$ {getCartTotal().toFixed(2)}</strong>
                                    </div>
                                </div>

                                <div className="resumo-acoes">
                                    <button 
                                        className="btn-limpar-carrinho"
                                        onClick={clearCart}
                                    >
                                        Limpar Carrinho
                                    </button>
                                    <button 
                                        className="btn-finalizar-compra"
                                        onClick={handleFinalizarCompra}
                                    >
                                        Finalizar Compra
                                    </button>
                                    <Link to="/produtos" className="btn-continuar">
                                        Continuar Comprando
                                    </Link>
                                </div>

                                <div className="beneficios">
                                    <div className="beneficio">
                                        <span className="beneficio-icon">🚚</span>
                                        <span>Frete grátis para compras acima de R$ 50</span>
                                    </div>
                                    <div className="beneficio">
                                        <span className="beneficio-icon">🔒</span>
                                        <span>Compra 100% segura</span>
                                    </div>
                                    <div className="beneficio">
                                        <span className="beneficio-icon">💳</span>
                                        <span>Parcele em até 6x sem juros</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}