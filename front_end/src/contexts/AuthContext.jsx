// front_end/src/contexts/AuthContext.jsx
// Contexto de autenticação para gerenciar login, registro e estado do usuário
import { createContext, useContext, useState, useEffect } from 'react';
import api from '../service/api';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');
        
        if (storedUser && storedToken) {
            setUser(JSON.parse(storedUser));
            api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
        }
        setLoading(false);
    }, []);

    const login = async (email, senha) => {
        try {
            const response = await api.post('/auth/login', { email, senha });
            const { token, funcionario } = response.data;
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(funcionario));
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            
            setUser(funcionario);
            return { success: true };
        } catch (error) {
            console.error('Erro no login:', error);
            return { 
                success: false, 
                error: error.response?.data?.message || 'Usuário não encontrado ou senha incorreta' 
            };
        }
    };

    const registrar = async (nome, email, senha, cargo = 'Funcionário', salario = 0.0) => {
        try {
            const response = await api.post('/auth/registrar', { 
                nome, 
                email, 
                senha, 
                cargo, 
                salario 
            });
            const { token, funcionario } = response.data;
            
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(funcionario));
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            
            setUser(funcionario);
            return { success: true, message: response.data.message };
        } catch (error) {
            console.error('Erro no registro:', error);
            return { 
                success: false, 
                error: error.response?.data?.message || 'Erro ao cadastrar usuário' 
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        delete api.defaults.headers.common['Authorization'];
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
        registrar,
        logout,
        isAuthenticated: !!user,
        isFuncionario: user?.tipo === 'FUNCIONARIO' || user?.role === 'ADMIN'
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
