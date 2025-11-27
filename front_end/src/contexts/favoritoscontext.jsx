// contexts/favoritoscontext.jsx
// Contexto de favoritos para gerenciar produtos marcados como favoritos pelo usuário
import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritosContext = createContext();

export const useFavoritos = () => {
    const context = useContext(FavoritosContext);
    if (!context) {
        throw new Error('useFavoritos deve ser usado dentro de um FavoritosProvider');
    }
    return context;
};

export const FavoritosProvider = ({ children }) => {
    const [favoritos, setFavoritos] = useState([]);

    // Carregar favoritos do localStorage ao inicializar
    useEffect(() => {
        const favoritosSalvos = localStorage.getItem('produtosFavoritos');
        if (favoritosSalvos) {
            setFavoritos(JSON.parse(favoritosSalvos));
        }
    }, []);

    // Salvar favoritos no localStorage sempre que mudar
    useEffect(() => {
        localStorage.setItem('produtosFavoritos', JSON.stringify(favoritos));
    }, [favoritos]);

    const isFavorito = (produtoId) => {
        return favoritos.includes(produtoId);
    };

    const toggleFavorito = (produtoId) => {
        setFavoritos(prev => {
            if (prev.includes(produtoId)) {
                // Remove dos favoritos
                return prev.filter(id => id !== produtoId);
            } else {
                // Adiciona aos favoritos
                return [...prev, produtoId];
            }
        });
    };

    const addFavorito = (produtoId) => {
        if (!favoritos.includes(produtoId)) {
            setFavoritos(prev => [...prev, produtoId]);
        }
    };

    const removeFavorito = (produtoId) => {
        setFavoritos(prev => prev.filter(id => id !== produtoId));
    };

    const clearFavoritos = () => {
        setFavoritos([]);
    };

    const value = {
        favoritos,
        isFavorito,
        toggleFavorito,
        addFavorito,
        removeFavorito,
        clearFavoritos
    };

    return (
        <FavoritosContext.Provider value={value}>
            {children}
        </FavoritosContext.Provider>
    );
};