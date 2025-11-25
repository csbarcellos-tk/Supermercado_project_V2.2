import { useCart } from '../../contexts/cartcontext';
import { Link } from 'react-router-dom';

const CartModal = ({ isOpen, onClose }) => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

    if (!isOpen) return null;

    return (
        <div className="cart-modal-overlay" onClick={onClose}>
            <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <h2>🛒 Meu Carrinho</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>
                
                <div className="cart-content">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <p>Seu carrinho está vazio</p>
                            <Link to="/produtos" className="continue-shopping" onClick={onClose}>
                                Continuar Comprando
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="cart-items">
                                {cartItems.map(item => (
                                    <div key={item.id} className="cart-item">
                                        <div className="item-image">
                                            <img src={item.image} alt={item.name} />
                                        </div>
                                        <div className="item-details">
                                            <h4>{item.name}</h4>
                                            <p className="item-unit">{item.unit}</p>
                                            <p className="item-price">R$ {item.price.toFixed(2)}</p>
                                        </div>
                                        <div className="item-quantity">
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            >
                                                +
                                            </button>
                                        </div>
                                        <button 
                                            className="remove-btn"
                                            onClick={() => removeFromCart(item.id)}
                                            aria-label="Remover item"
                                        >
                                            🗑️
                                        </button>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="cart-footer">
                                <div className="cart-total">
                                    <strong>Total: R$ {getCartTotal().toFixed(2)}</strong>
                                </div>
                                <div className="cart-actions">
                                    <button className="clear-cart-btn" onClick={clearCart}>
                                        Limpar Carrinho
                                    </button>
                                    <Link to="/carrinho" className="checkout-btn" onClick={onClose}>
                                        Ver Carrinho
                                    </Link>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CartModal;
