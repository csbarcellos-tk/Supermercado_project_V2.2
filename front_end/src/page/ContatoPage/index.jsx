// front_end/src/page/ContatoPage/index.jsx
// Página de contato com informações e formulário de contato
import { useState } from 'react';
import Header from '../../componets/Header';
import Footer from '../../componets/Footer';
import './style.css';

export default function ContatoPage() {
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        telefone: '',
        assunto: '',
        mensagem: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        setFormData({
            nome: '',
            email: '',
            telefone: '',
            assunto: '',
            mensagem: ''
        });
    };

    return (
        <>
            <Header />
            <main className="contato-page">
                <section className="contato-hero">
                    <div className="hero-content">
                        <h1>Entre em Contato</h1>
                        <p>Estamos aqui para ajudar você!</p>
                    </div>
                </section>

                <section className="contato-container">
                    <div className="contato-info">
                        <div className="info-section">
                            <h2>Fale Conosco</h2>
                            <p>Tem alguma dúvida, sugestão ou reclamação? Entre em contato através dos nossos canais de atendimento.</p>
                        </div>

                        <div className="info-cards">
                            <div className="contact-card">
                                <div className="card-icon">📍</div>
                                <h3>Endereço</h3>
                                <p>Av. Brasil, 1000</p>
                                <p>Salvador, BA</p>
                            </div>

                            <div className="contact-card">
                                <div className="card-icon">📞</div>
                                <h3>Telefone</h3>
                                <p>(71) 9879-9123</p>
                                <p>Seg a Sex: 8h às 18h</p>
                            </div>

                            <div className="contact-card">
                                <div className="card-icon">💬</div>
                                <h3>WhatsApp</h3>
                                <p>(71) 9831-0923</p>
                                <p>Atendimento rápido</p>
                            </div>

                            <div className="contact-card">
                                <div className="card-icon">✉️</div>
                                <h3>E-mail</h3>
                                <p>contato@mercado.com.br</p>
                                <p>Resposta em até 24h</p>
                            </div>
                        </div>

                        <div className="horario-section">
                            <h3>⏰ Horário de Funcionamento</h3>
                            <div className="horarios">
                                <div className="horario-item">
                                    <span className="dia">Segunda a Sexta</span>
                                    <span className="hora">8:00 - 20:00</span>
                                </div>
                                <div className="horario-item">
                                    <span className="dia">Sábado</span>
                                    <span className="hora">8:00 - 18:00</span>
                                </div>
                                <div className="horario-item">
                                    <span className="dia">Domingo</span>
                                    <span className="hora">8:00 - 14:00</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contato-form-container">
                        <h2>Envie sua Mensagem</h2>
                        <form onSubmit={handleSubmit} className="contato-form">
                            <div className="form-group">
                                <label htmlFor="nome">Nome Completo *</label>
                                <input
                                    type="text"
                                    id="nome"
                                    name="nome"
                                    value={formData.nome}
                                    onChange={handleChange}
                                    required
                                    placeholder="Seu nome"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">E-mail *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="seu@email.com"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="telefone">Telefone</label>
                                <input
                                    type="tel"
                                    id="telefone"
                                    name="telefone"
                                    value={formData.telefone}
                                    onChange={handleChange}
                                    placeholder="(00) 00000-0000"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="assunto">Assunto *</label>
                                <select
                                    id="assunto"
                                    name="assunto"
                                    value={formData.assunto}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Selecione um assunto</option>
                                    <option value="duvida">Dúvida</option>
                                    <option value="sugestao">Sugestão</option>
                                    <option value="reclamacao">Reclamação</option>
                                    <option value="elogio">Elogio</option>
                                    <option value="outros">Outros</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="mensagem">Mensagem *</label>
                                <textarea
                                    id="mensagem"
                                    name="mensagem"
                                    value={formData.mensagem}
                                    onChange={handleChange}
                                    required
                                    rows="6"
                                    placeholder="Escreva sua mensagem aqui..."
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-enviar">
                                Enviar Mensagem
                            </button>
                        </form>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
