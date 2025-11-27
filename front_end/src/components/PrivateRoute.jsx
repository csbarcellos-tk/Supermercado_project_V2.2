// front_end/src/components/PrivateRoute.jsx
// Componente de rota privada que protege rotas para usuários autenticados
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function PrivateRoute({ children }) {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                fontSize: '1.5rem'
            }}>
                Carregando...
            </div>
        );
    }

    return isAuthenticated ? children : <Navigate to="/login" />;
}
