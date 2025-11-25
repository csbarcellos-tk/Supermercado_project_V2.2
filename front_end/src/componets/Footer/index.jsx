import './style.css'
import { Link } from 'react-router-dom'

const infoMercado = {
    name: "CD de Sabá",
    cnpj: "12.345.678/0001-99",
    address: "Av. Brasil, 1000 - Salvador, BA",
    phone: "(71) 9879-9123",
    whatsapp: "(71) 9831-0923",
    email: "contato@mercado.com.br"
};

export default function Footer(){
    const anoAtual = new Date().getFullYear();
    
    return(
        <footer className='footer' role='contentinfo'>
            <div className='footer-container'>
                <div className='footer-section'>
                    <div className='footer-brand'>
                        <strong className='footer-company-name'>{infoMercado.name}</strong>
                    </div>
                    <div className='footer-contact-info'>
                        <div className='contact-item'>
                            <span className='contact-icon'>📍</span>
                            <address className='footer-address'>{infoMercado.address}</address>
                        </div>
                        <div className='contact-item'>
                            <span className='contact-icon'>📞</span>
                            <span>{infoMercado.phone}</span>
                        </div>
                        <div className='contact-item'>
                            <span className='contact-icon'>💬</span>
                            <span>{infoMercado.whatsapp}</span>
                        </div>
                    </div>
                </div>

                <div className='footer-section'>
                    <strong className='footer-section-title'>Links Rápidos</strong>
                    <nav className='footer-nav'>
                        <Link to="/" className='footer-link'>Início</Link>
                        <Link to="/produtos" className='footer-link'>Produtos</Link>
                        <Link to="/ofertas" className='footer-link'>Ofertas</Link>
                        <Link to="/contato" className='footer-link'>Contato</Link>
                    </nav>
                </div>

                <div className='footer-section'>
                    <strong className='footer-section-title'>Redes Sociais</strong>
                    <div className='footer-social'>
                        <a href="#" className='social-link' aria-label='Facebook'>👤</a>
                        <a href="#" className='social-link' aria-label='Instagram'>📷</a>
                        <a href="#" className='social-link' aria-label='WhatsApp'>💬</a>
                    </div>
                    <div className='footer-email'>
                        <span className='contact-icon'>✉️</span>
                        <a href={`mailto:${infoMercado.email}`}>{infoMercado.email}</a>
                    </div>
                </div>
            </div>

            <div className='footer-bottom'>
                <small className='footer-copy'>
                    &copy; {anoAtual} {infoMercado.name} - CNPJ: {infoMercado.cnpj}
                </small>
            </div>
        </footer>
    )
}