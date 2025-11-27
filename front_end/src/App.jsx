// front_end/src/App.jsx
// Configuração principal do aplicativo com rotas e provedores de contexto
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './contexts/AuthContext'
import { CartProvider } from './contexts/cartcontext'
import { FavoritosProvider } from './contexts/favoritoscontext'
import { ThemeProvider } from './contexts/ThemeContext'
import PrivateRoute from './components/PrivateRoute'
import HomePage from './page/HomePage'
import ProdutosPage from './page/ProdutosPage'
import OfertasPage from './page/OfertasPage'
import ContatoPage from './page/ContatoPage'
import LoginPage from './page/LoginPage'
import FavoritoPage from './page/FavoritoPage'
import AdminDashboard from './page/AdminDashboard'
import AdminProdutos from './page/AdminProdutos'
import CarrinhoPage from './page/CarrinhoPage'


function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <FavoritosProvider> 
            <Router>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/produtos" element={<ProdutosPage />} />
                <Route path="/carrinho" element={<CarrinhoPage />} />
                <Route path="/ofertas" element={<OfertasPage />} />
                <Route path="/contato" element={<ContatoPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/favoritos" element={<FavoritoPage />} />
                
                <Route path="/admin/dashboard" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
                <Route path="/admin/produtos" element={<PrivateRoute><AdminProdutos /></PrivateRoute>} />
              </Routes>
            </Router>
          </FavoritosProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App