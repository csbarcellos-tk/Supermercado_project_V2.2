// front_end/src/page/AdminProdutos/index.jsx
// Página de gerenciamento de produtos no painel administrativo
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../service/api';
import './style.css';

export default function AdminProdutos() {
    const { logout } = useAuth();
    const [produtos, setProdutos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        nome: '',
        categoria: '',
        preco: '',
        unidade: '',
        descricao: ''
    });

    useEffect(() => {
        loadProdutos();
    }, []);

    const loadProdutos = async () => {
        try {
            // Simulando dados por enquanto
            const mockProdutos = [
                { id: 1, nome: 'Arroz Tipo 1', categoria: 'Grãos', preco: 25.90, unidade: '5kg' },
                { id: 2, nome: 'Feijão Preto', categoria: 'Grãos', preco: 8.50, unidade: '1kg' },
                { id: 3, nome: 'Óleo de Soja', categoria: 'Óleos', preco: 6.90, unidade: '900ml' },
            ];
            setProdutos(mockProdutos);
            setLoading(false);
        } catch (error) {
            console.error('Erro ao carregar produtos:', error);
            setLoading(false);
        }
    };

    const handleAdd = () => {
        setEditingProduct(null);
        setFormData({ nome: '', categoria: '', preco: '', unidade: '', descricao: '' });
        setShowModal(true);
    };

    const handleEdit = (produto) => {
        setEditingProduct(produto);
        setFormData(produto);
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Tem certeza que deseja excluir este produto?')) {
            try {
                // await api.delete(`/produtos/${id}`);
                setProdutos(produtos.filter(p => p.id !== id));
                alert('Produto excluído com sucesso!');
            } catch (error) {
                alert('Erro ao excluir produto');
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingProduct) {
                // await api.put(`/produtos/${editingProduct.id}`, formData);
                setProdutos(produtos.map(p => p.id === editingProduct.id ? { ...p, ...formData } : p));
                alert('Produto atualizado com sucesso!');
            } else {
                // const response = await api.post('/produtos', formData);
                const newProduct = { id: Date.now(), ...formData, preco: parseFloat(formData.preco) };
                setProdutos([...produtos, newProduct]);
                alert('Produto adicionado com sucesso!');
            }
            setShowModal(false);
        } catch (error) {
            alert('Erro ao salvar produto');
        }
    };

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
                    <Link to="/admin/dashboard" className="nav-item">
                        <span>🏠</span>
                        Dashboard
                    </Link>
                    <Link to="/admin/produtos" className="nav-item active">
                        <span>📦</span>
                        Produtos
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
                    <h1>Gerenciar Produtos</h1>
                    <button onClick={logout} className="btn-logout">Sair</button>
                </header>

                <div className="admin-content">
                    <div className="content-header">
                        <button onClick={handleAdd} className="btn-primary">
                            + Adicionar Produto
                        </button>
                    </div>

                    {loading ? (
                        <div className="loading">Carregando...</div>
                    ) : (
                        <div className="table-container">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Nome</th>
                                        <th>Categoria</th>
                                        <th>Preço</th>
                                        <th>Unidade</th>
                                        <th>Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {produtos.map(produto => (
                                        <tr key={produto.id}>
                                            <td>{produto.id}</td>
                                            <td>{produto.nome}</td>
                                            <td>{produto.categoria}</td>
                                            <td>R$ {produto.preco.toFixed(2)}</td>
                                            <td>{produto.unidade}</td>
                                            <td>
                                                <button 
                                                    onClick={() => handleEdit(produto)}
                                                    className="btn-edit"
                                                >
                                                    ✏️ Editar
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(produto.id)}
                                                    className="btn-delete"
                                                >
                                                    🗑️ Excluir
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h2>{editingProduct ? 'Editar Produto' : 'Adicionar Produto'}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Nome</label>
                                <input
                                    type="text"
                                    value={formData.nome}
                                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Categoria</label>
                                <input
                                    type="text"
                                    value={formData.categoria}
                                    onChange={(e) => setFormData({...formData, categoria: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Preço</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={formData.preco}
                                    onChange={(e) => setFormData({...formData, preco: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Unidade</label>
                                <input
                                    type="text"
                                    value={formData.unidade}
                                    onChange={(e) => setFormData({...formData, unidade: e.target.value})}
                                    required
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                                    Cancelar
                                </button>
                                <button type="submit" className="btn-primary">
                                    Salvar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
