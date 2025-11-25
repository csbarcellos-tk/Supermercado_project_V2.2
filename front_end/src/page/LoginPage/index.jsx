import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import logo from '../../assets/imagens/Hiper.png';
import './style.css';

export default function LoginPage() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const result = await login(formData.email, formData.password);
        
        setLoading(false);

        if (result.success) {
            navigate('/admin/dashboard');
        } else {
            setError(result.error);
        }
    };

    return (
        <div className="login-page">
            <Link to="/" className="back-home-link">
                ← Voltar ao site
            </Link>

            <div className="login-container">
                <div className="login-card">
                    {/* Logo e Título */}
                    <div className="login-header">
                        <div className="login-logo">
                            <img src={logo} alt="Hiper +" />
                        </div>
                        <h1>Hiper +</h1>
                        <p className="login-subtitle">Área do Funcionário</p>
                    </div>

                    {/* Mensagem de Erro */}
                    {error && (
                        <div className="error-message">
                            ⚠️ {error}
                        </div>
                    )}

                    {/* Formulário */}
                    <form onSubmit={handleSubmit} className="login-form">
                        <div className="form-group">
                            <label htmlFor="email">📧 Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="seu@email.com"
                                disabled={loading}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">🔒 Senha</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                placeholder="••••••••"
                                disabled={loading}
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="btn-login"
                            disabled={loading}
                        >
                            {loading ? '⏳ Entrando...' : '→ Entrar'}
                        </button>
                    </form>

                    {/* Rodapé */}
                    <div className="login-footer">
                        <p className="help-text">🔐 Acesso restrito a funcionários</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
