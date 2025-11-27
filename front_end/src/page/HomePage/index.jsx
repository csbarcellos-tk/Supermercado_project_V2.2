// front_end/src/page/HomePage/index.jsx
// Página inicial do Hiper + Mercado com destaques e serviços
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // ← Adicione esta importação
import api from '../../service/api';
import Header from '../../componets/Header';
import Footer from '../../componets/Footer';
import { Link } from 'react-router-dom';
import './style.css';

export default function HomerPage() {
    const [currentFeature, setCurrentFeature] = useState(0);
    const navigate = useNavigate(); // ← Adicione este hook

    const features = [
        {
            icon: '📦',
            title: 'Mais de 75 Produtos',
            description: 'Variedade completa para toda sua família'
        },
        {
            icon: '🚚',
            title: 'Entrega Rápida',
            description: 'Receba suas compras em casa em até 2 horas'
        },
        {
            icon: '💰',
            title: 'Melhores Preços',
            description: 'Economize até 36% com nossas ofertas especiais'
        },
        {
            icon: '🏷️',
            title: '18 Categorias',
            description: 'Do básico ao gourmet, tudo em um só lugar'
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentFeature((prev) => (prev + 1) % features.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [features.length]);

    const handleFazerCompra = () => {
        navigate('/produtos');
    };

    const handleVerOfertas = () => {
        navigate('/ofertas');
    }

    return (
        <>
            <Header />
            <section className='home'>
                {/* Hero Section */}
                <div className='home__hero'>
                    <div className='hero__content'>
                        <div className='hero__text'>
                            <h1 className='hero__title'>
                                <span className='hero__greeting'>Bem-Vindo ao</span>
                                <span className='hero__brand'>Hiper + Mercado</span>
                            </h1>
                            <p className='hero__subtitle'>
                                Sua feira completa com mais de 75 produtos frescos e de qualidade. 
                                Entrega rápida, melhores preços e ofertas imperdíveis para toda sua família!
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
                                <Link to="/produtos" className='btn btn--primary'>
                                    <span className='btn-icon'>🛒</span>
                                    Ver Produtos 
                                </Link>
                                <Link to="/ofertas" className='btn btn--secondary'>
                                    <span className='btn-icon'>$</span>
                                    Ofertas 
                                </Link>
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
                                <p>Navegue por 75+ produtos em 18 categorias diferentes</p>
                                <Link to="/produtos" className='service-btn'>
                                    Ver Catálogo
                                </Link>
                            </div>

                            <div className='service-card'>
                                <div className='service-icon'>🚚</div>
                                <h3>Entrega Rápida</h3>
                                <p>Entrega em até 2 horas e frete grátis acima de R$ 100</p>
                                <Link to="/contato" className='service-btn'>
                                    Saber Mais
                                </Link>
                            </div>

                            <div className='service-card'>
                                <div className='service-icon'>🔥</div>
                                <h3>Ofertas Imperdíveis</h3>
                                <p>32 ofertas ativas com descontos de até 36% OFF</p>
                                <Link to="/ofertas" className='service-btn'>
                                    Ver Ofertas
                                </Link>
                            </div>

                            <div className='service-card'>
                                <div className='service-icon'>%</div>
                                <h3>Parcelamento</h3>
                                <p>Parcele em até 6x sem juros e pague com segurança</p>
                                <Link to="/contato" className='service-btn'>
                                    Saiba Como
                                </Link>
                            </div>

                            <div className='service-card'>
                                <div className='service-icon'>🍎</div>
                                <h3>Produtos Frescos</h3>
                                <p>Frutas, verduras e carnes selecionadas diariamente</p>
                                <Link to="/produtos" className='service-btn'>
                                    Conferir
                                </Link>
                            </div>

                            <div className='service-card'>
                                <div className='service-icon'>⭐</div>
                                <h3>Qualidade Garantida</h3>
                                <p>Produtos testados e aprovados com garantia de qualidade</p>
                                <Link to="/contato" className='service-btn'>
                                    Entrar em Contato
                                </Link>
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
                                <div className='product-badge'>🔥 -28% OFF</div>
                                <div className='product-icon'>🍚</div>
                                <h3>Arroz Tipo 1</h3>
                                <p className='product-old-price'>De: R$ 35,90</p>
                                <p className='product-price'>Por: R$ 25,90/5kg</p>
                                <Link to="/ofertas" className='product-btn'>
                                    Ver Oferta
                                </Link>
                            </div>

                            <div className='product-card'>
                                <div className='product-badge'>⭐ DESTAQUE</div>
                                <div className='product-icon'>🍎</div>
                                <h3>Banana Nanica</h3>
                                <p className='product-price'>R$ 5,90/kg</p>
                                <Link to="/produtos" className='product-btn'>
                                    Adicionar
                                </Link>
                            </div>

                            <div className='product-card'>
                                <div className='product-badge'>🔥 -32% OFF</div>
                                <div className='product-icon'>🫘</div>
                                <h3>Feijão Preto</h3>
                                <p className='product-old-price'>De: R$ 12,50</p>
                                <p className='product-price'>Por: R$ 8,50/kg</p>
                                <Link to="/ofertas" className='product-btn'>
                                    Ver Oferta
                                </Link>
                            </div>

                            <div className='product-card'>
                                <div className='product-badge'>⭐ DESTAQUE</div>
                                <div className='product-icon'>🥛</div>
                                <h3>Leite Integral</h3>
                                <p className='product-price'>R$ 5,50/L</p>
                                <Link to="/produtos" className='product-btn'>
                                    Adicionar
                                </Link>
                            </div>

                            <div className='product-card'>
                                <div className='product-badge'>🔥 -30% OFF</div>
                                <div className='product-icon'></div>
                                <h3>Óleo de Soja</h3>
                                <p className='product-old-price'>De: R$ 9,90</p>
                                <p className='product-price'>Por: R$ 6,90/900ml</p>
                                <Link to="/ofertas" className='product-btn'>
                                    Ver Oferta
                                </Link>
                            </div>

                            <div className='product-card'>
                                <div className='product-badge'>⭐ DESTAQUE</div>
                                <div className='product-icon'>☕</div>
                                <h3>Café Torrado</h3>
                                <p className='product-price'>R$ 12,90/500g</p>
                                <Link to="/produtos" className='product-btn'>
                                    Adicionar
                                </Link>
                            </div>

                            <div className='product-card'>
                                <div className='product-badge'>🆕 NOVO</div>
                                <div className='product-icon'>🧀</div>
                                <h3>Queijo Mussarela</h3>
                                <p className='product-price'>R$ 32,90/kg</p>
                                <Link to="/produtos" className='product-btn'>
                                    Adicionar
                                </Link>
                            </div>

                            <div className='product-card'>
                                <div className='product-badge'>🍞 PADARIA</div>
                                <div className='product-icon'>🥖</div>
                                <h3>Pão Francês</h3>
                                <p className='product-price'>R$ 12,90/kg</p>
                                <Link to="/produtos" className='product-btn'>
                                    Adicionar
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}