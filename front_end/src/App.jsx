import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './contexts/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import HomePage from './page/HomePage'
import ProdutosPage from './page/ProdutosPage'
import OfertasPage from './page/OfertasPage'
import ContatoPage from './page/ContatoPage'
import LoginPage from './page/LoginPage'
import AdminDashboard from './page/AdminDashboard'
import AdminProdutos from './page/AdminProdutos'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/produtos" element={<ProdutosPage />} />
          <Route path="/ofertas" element={<OfertasPage />} />
          <Route path="/contato" element={<ContatoPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/dashboard" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
          <Route path="/admin/produtos" element={<PrivateRoute><AdminProdutos /></PrivateRoute>} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
