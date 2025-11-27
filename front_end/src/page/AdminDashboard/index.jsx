// front_end/src/page/AdminDashboard/index.jsx
// Página do Dashboard Administrativo para gerenciar o mercado
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './style.css';

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const menuItems = [
        { icon: '📦', title: 'Produtos', description: 'Gerenciar produtos', link: '/admin/produtos', color: '#667eea' },
        { icon: '🔥', title: 'Ofertas', description: 'Gerenciar ofertas', link: '/admin/ofertas', color: '#ff6b6b' },
        { icon: '👥', title: 'Funcionários', description: 'Gerenciar funcionários', link: '/admin/funcionarios', color: '#2ecc71' },
        { icon: '📊', title: 'Relatórios', description: 'Ver estatísticas', link: '/admin/relatorios', color: '#f39c12' },
    ];

    return (
        <div className="admin-dashboard">
            <aside className="admin-sidebar">
                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        <span className="logo-icon">🛒</span>
                        <h2>Admin Panel</h2>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    <Link to="/admin/dashboard" className="nav-item active">
                        <span>🏠</span>
                        Dashboard
                    </Link>
                    <Link to="/admin/produtos" className="nav-item">
                        <span>📦</span>
                        Produtos
                    </Link>
                    <Link to="/admin/ofertas" className="nav-item">
                        <span>🔥</span>
                        Ofertas
                    </Link>
                    <Link to="/admin/funcionarios" className="nav-item">
                        <span>👥</span>
                        Funcionários
                    </Link>
                </nav>

                <div className="sidebar-footer">
                    <Link to="/" className="back-site">
                        ← Voltar ao Site
                    </Link>
                </div>
            </aside>

            <main className="admin-main">
                <header className="admin-header">
                    <h1>Dashboard</h1>
                    <div className="admin-user">
                        <span className="user-name">👤 {user?.nome || user?.username}</span>
                        <button onClick={handleLogout} className="btn-logout">
                            Sair
                        </button>
                    </div>
                </header>

                <div className="dashboard-content">
                    <div className="welcome-card">
                        <h2>Bem-vindo, {user?.nome || user?.username}! 👋</h2>
                        <p>Gerencie seu mercado de forma eficiente</p>
                    </div>

                    <div className="dashboard-grid">
                        {menuItems.map((item, index) => (
                            <Link 
                                key={index} 
                                to={item.link} 
                                className="dashboard-card"
                                style={{ borderTop: `4px solid ${item.color}` }}
                            >
                                <div className="card-icon" style={{ color: item.color }}>
                                    {item.icon}
                                </div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <span className="card-arrow">→</span>
                            </Link>
                        ))}
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon">📦</div>
                            <div className="stat-info">
                                <h4>Total de Produtos</h4>
                                <p className="stat-number">128</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">🔥</div>
                            <div className="stat-info">
                                <h4>Ofertas Ativas</h4>
                                <p className="stat-number">8</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">👥</div>
                            <div className="stat-info">
                                <h4>Funcionários</h4>
                                <p className="stat-number">5</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon">📊</div>
                            <div className="stat-info">
                                <h4>Vendas Hoje</h4>
                                <p className="stat-number">R$ 2.450</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
