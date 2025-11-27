// src/context/CartContext.jsx
// Contexto do carrinho de compras para gerenciar itens adicionados, removidos e quantidades
import { createContext, useContext, useState } from 'react';

// Criar o Context
const CartContext = createContext();

// Provider do Carrinho
export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // Adicionar item ao carrinho
    const addToCart = (product) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);
            
            if (existingItem) {
                // Se já existe, aumenta a quantidade
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                // Se é novo, adiciona com quantidade 1
                return [...prevItems, { ...product, quantity: 1 }];
            }
        });
    };

    // Remover item do carrinho
    const removeFromCart = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    };

    // Atualizar quantidade
    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
            return;
        }

        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            )
        );
    };

    // Limpar carrinho
    const clearCart = () => {
        setCartItems([]);
    };

    // Calcular total de itens (para o badge)
    const getTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    // Calcular total do carrinho
    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getTotalItems,
            getCartTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};

// Hook personalizado para usar o carrinho
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};