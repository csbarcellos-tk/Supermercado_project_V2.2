import { useState, useEffect } from 'react';
import api from '../../services/api';
import './style.css';

export default function HomerPage() {

    const [currentFeature, setCurrentFeature] = useState(0)

    const features = [
        
        
        {
            icon: '🛒',
            title: 'Produtos com Qualidade',
            description: 'Produtos testados e aprovados pelos melhores varejos'
        },
        {
            icon: '🚚',
            title: 'Entrega Rápida',
            description: 'Receba suas compras em casa com rapidez e segurança'
        },
        {
            icon: '💰',
            title: 'Aconselhamento Financeiro',
            description: 'O melhor custo-benefício da região com ofertas especiais'
        }
    ]

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentFeature((prev) => (prev + 1) % features.length)
        }, 4000)
        return () => clearInterval(interval)
    }, [features.length])


    return (
        <section className='home'>
            {/* Hero Section */}
            <div className='home__hero'>
                <div className='hero__content'>
                    <div className='hero__text'>
                        <h1 className='hero__title'>
                            <span className='hero__greeting'>Bem-Vindo ao</span>
                            <span className='hero__brand'>Infomercado</span>
                        </h1>
                        <p className='hero__subtitle'>
                            Sua feira completa com os melhores preços. Frutas frescas,
                            produtos de qualidade e entrega rápida para sua família.
                        </p>

                        <div className='hero__features'>
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className={`feature-item ${index === currentFeature ? 'active' : ''}`}
                                >
                                    <span className='feature-icon'>{feature.icon}</span>
                                    <div className='feature-text'>
                                        <strong>{feature.title}</strong>
                                        <span>{feature.description}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className='hero__actions'>
                            <button className='btn btn--primary'>
                                <span className='btn-icon'>🛒</span>
                                Fazer Compra
                            </button>
                            <button className='btn btn--secondary'>
                                <span className='btn-icon'>📱</span>
                                Ver Ofertas
                            </button>
                        </div>
                    </div>

                    <div className='hero__image'>
                        <div className='image-placeholder'>
                            <span className='market-icon'>🏪</span>
                            <div className='floating-items'>🛒🍎🥦</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Services Section */}
            <div className='services-section'>
                <div className='container'>
                    <h2 className='services__title'>Nossos Serviços</h2>
                    <p className='services__subtitle'>
                        Conheça todos os serviços que oferecemos para sua comodidade
                    </p>

                    <div className='services-grid'>
                        <div className='service-card'>
                            <div className='service-icon'>🛒</div>
                            <h3>Compra Online</h3>
                            <p>Faça suas compras pelo site ou app com facilidade</p>
                            <button className='service-btn'>Comprar</button>
                        </div>

                        <div className='service-card'>
                            <div className='service-icon'>🚚</div>
                            <h3>Entrega Rápida</h3>
                            <p>Receba suas compras em casa em até 2 horas</p>
                            <button className='service-btn'>Solicitar</button>
                        </div>

                        <div className='service-card'>
                            <div className='service-icon'>💰</div>
                            <h3>Preço Baixo</h3>
                            <p>Melhores preços da região com qualidade garantida</p>
                            <button className='service-btn'>Ver Ofertas</button>
                        </div>

                        <div className='service-card'>
                            <div className='service-icon'>⏰</div>
                            <h3>Horário Estendido</h3>
                            <p>Atendemos até mais tarde para sua conveniência</p>
                            <button className='service-btn'>Ver Horários</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Products Section */}
            <div className='products-section'>
                <div className='container'>
                    <h2 className='products__title'>Destaques da Semana</h2>
                    <p className='products__subtitle'>
                        Confira nossas ofertas especiais e produtos frescos
                    </p>

                    <div className='products-grid'>
                        <div className='product-card'>
                            <div className='product-badge'>OFERTA</div>
                            <div className='product-icon'>🍎</div>
                            <h3>Frutas Frescas</h3>
                            <p className='product-price'>R$ 8,99/kg</p>
                            <button className='product-btn'>Adicionar</button>
                        </div>

                        <div className='product-card'>
                            <div className='product-badge'>FRESCO</div>
                            <div className='product-icon'>🥦</div>
                            <h3>Verduras Orgânicas</h3>
                            <p className='product-price'>R$ 6,49/kg</p>
                            <button className='product-btn'>Adicionar</button>
                        </div>

                        <div className='product-card'>
                            <div className='product-badge'>PROMO</div>
                            <div className='product-icon'>🥩</div>
                            <h3>Carnes Selecionadas</h3>
                            <p className='product-price'>R$ 29,90/kg</p>
                            <button className='product-btn'>Adicionar</button>
                        </div>

                        <div className='product-card'>
                            <div className='product-badge'>NOVO</div>
                            <div className='product-icon'>🍞</div>
                            <h3>Padaria Artesanal</h3>
                            <p className='product-price'>R$ 12,90</p>
                            <button className='product-btn'>Adicionar</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className='cta-section'>
                <div className='container'>
                    <div className='cta-content'>
                        <h2>Precisa de Ajuda?</h2>
                        <p>Nossa equipe está pronta para te atender</p>
                        <div className='cta-actions'>
                            <button className='btn btn--outline'>
                                <span className='btn-icon'>📞</span>
                                (11) 1234-5678
                            </button>
                            <button className='btn btn--outline'>
                                <span className='btn-icon'>💬</span>
                                WhatsApp
                            </button>
                            <button className='btn btn--outline'>
                                <span className='btn-icon'>📍</span>
                                Ver Localização
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}