import './styles.css'

const infoMecado = {
    name: "Cd de Saba",
    cnpj: "12.345.678/0001-99",
    address: "Av.Brasil, 1000 - Savlador, BA",
    phone: "(71) 9879-9123",
    whatsapp: "(71) 9831-0923",
    email: "contanto@mecado.com.br"
};

export default function Footer(){
    const anoAtual = new Date().getFullYear();
    
    return(
        <footer className='footer' role= 'contentinfo'>
            <div className='footer-content'>
                <div className='footer-section'>
                    <strong className='footer-copany'>
                        {infoMecado.name} &copy; {anoAtual}
                    </strong>
                    <address className='footer-address'> 
                        {infoMecado.address}
                    </address>
                    <div className='footer-contact'>
                           📞 {infoMercado.phone}
                    </div>
                    <div className='footer-contact'>
                        📱 {infoMercado.whatsapp}
                    </div>
                    <div className='footer-contact'>
                        ✉️ {infoMercado.email}
                    </div>

                    <div className='footer-social'>
                        <a href="#" className='social-link' aria-label='Facebook'></a>
                        <a href="#" className='social-link' aria-label='Instagram'></a>
                        <a href="#" className='social-link' aria-label='WhatsApp'></a>
                    </div>
                </div>

                <div className='footer-section'>
                    <div className='footer-links-title'>Links</div>
                        <a href="/sobre" className='footer-link'>Sobre Nós</a>
                        <a href="/contando" className='footer-link'>Fale Conosco</a>
                </div>
            </div>
            <small className='footer-copy'>
                &copy: {anoAtual} {infoMecado.name}. Todos os direitos reservados. |
                CNPJ: {infoMecado.cnpj}
            </small>
        </footer>
    )
}