import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import logo from '../../assets/imagens/Hiper.png';
import './style.css';

export default function LoginPage() {
    const [isRegistering, setIsRegistering] = useState(false);
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        password: '',
        confirmPassword: '',
        cargo: '',
        salario: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login, registrar } = useAuth();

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

        if (isRegistering) {
            // Validações para registro
            if (formData.password !== formData.confirmPassword) {
                setError('As senhas não coincidem');
                setLoading(false);
                return;
            }
            if (formData.password.length < 6) {
                setError('A senha deve ter no mínimo 6 caracteres');
                setLoading(false);
                return;
            }

            const result = await registrar(
                formData.nome,
                formData.email,
                formData.password,
                formData.cargo || 'Funcionário',
                parseFloat(formData.salario) || 0.0
            );
            
            setLoading(false);

            if (result.success) {
                navigate('/admin/dashboard');
            } else {
                setError(result.error);
            }
        } else {
            // Login
            const result = await login(formData.email, formData.password);
            
            setLoading(false);

            if (result.success) {
                navigate('/admin/dashboard');
            } else {
                setError(result.error);
            }
        }
    };

    const toggleMode = () => {
        setIsRegistering(!isRegistering);
        setError('');
        setFormData({
            nome: '',
            email: '',
            password: '',
            confirmPassword: '',
            cargo: '',
            salario: ''
        });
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
                        <p className="login-subtitle">
                            {isRegistering ? 'Cadastro de Funcionário' : 'Área do Funcionário'}
                        </p>
                    </div>

                    {/* Mensagem de Erro */}
                    {error && (
                        <div className="error-message">
                            ⚠️ {error}
                        </div>
                    )}

                    {/* Formulário */}
                    <form onSubmit={handleSubmit} className="login-form">
                        {isRegistering && (
                            <div className="form-group">
                                <label htmlFor="nome">👤 Nome Completo</label>
                                <input
                                    type="text"
                                    id="nome"
                                    name="nome"
                                    value={formData.nome}
                                    onChange={handleChange}
                                    required
                                    placeholder="Seu nome completo"
                                    disabled={loading}
                                />
                            </div>
                        )}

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
                                minLength={isRegistering ? 6 : undefined}
                            />
                        </div>

                        {isRegistering && (
                            <>
                                <div className="form-group">
                                    <label htmlFor="confirmPassword">🔒 Confirmar Senha</label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                        placeholder="••••••••"
                                        disabled={loading}
                                        minLength={6}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="cargo">💼 Cargo</label>
                                    <input
                                        type="text"
                                        id="cargo"
                                        name="cargo"
                                        value={formData.cargo}
                                        onChange={handleChange}
                                        placeholder="Ex: Vendedor, Gerente..."
                                        disabled={loading}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="salario">💰 Salário</label>
                                    <input
                                        type="number"
                                        id="salario"
                                        name="salario"
                                        value={formData.salario}
                                        onChange={handleChange}
                                        placeholder="0.00"
                                        disabled={loading}
                                        step="0.01"
                                        min="0"
                                    />
                                </div>
                            </>
                        )}

                        <button 
                            type="submit" 
                            className="btn-login"
                            disabled={loading}
                        >
                            {loading 
                                ? (isRegistering ? '⏳ Cadastrando...' : '⏳ Entrando...') 
                                : (isRegistering ? '✓ Cadastrar' : '→ Entrar')
                            }
                        </button>
                    </form>

                    {/* Alternar entre Login e Registro */}
                    <div className="toggle-mode">
                        <button 
                            type="button" 
                            onClick={toggleMode} 
                            className="btn-toggle"
                            disabled={loading}
                        >
                            {isRegistering 
                                ? '← Já tenho conta, fazer login' 
                                : '+ Criar nova conta'
                            }
                        </button>
                    </div>

                    {/* Rodapé */}
                    <div className="login-footer">
                        <p className="help-text">🔐 Acesso restrito a funcionários</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
