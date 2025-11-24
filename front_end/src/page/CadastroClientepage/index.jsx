import { useForm } from 'react-hook-form';
import './style.css';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import api from '../../services/api';

// 🔹 SCHEMA PARA CLIENTE
const esquemaDeCadastro = yup.object({
    nome: yup
        .string()
        .required('O nome é obrigatório')
        .min(3, 'O nome deve ter pelo menos 3 caracteres'),
    email: yup
        .string()
        .email('Formato de e-mail inválido')
        .required('O e-mail é obrigatório'),
    senha: yup
        .string()
        .min(3, 'A senha deve ter pelo menos 3 caracteres')
        .required('A senha é obrigatória'),
    confirmaSenha: yup
        .string()
        .oneOf([yup.ref('senha'), null], 'As senhas devem ser iguais')
        .required('A confirmação de senha é obrigatória'),
});

export default function CadastroClientePage() {

    const {
        register: registraCampo, 
        handleSubmit: lidarComEnvioFormulario, 
        formState: { errors: erroDoFormulario, isSubmitting: estaEnviando }, 
        reset: limparCamposDoFormulario,
    } = useForm({
        resolver: yupResolver(esquemaDeCadastro),
        defaultValues: {
            nome: '',
            email: '',
            senha: '',
            confirmaSenha: '',
        }
    });

    // 🔹 ENVIO DO FORMULÁRIO PARA CADASTRAR CLIENTE
    async function enviarDados(dadosDoFormulario) {
        const dadosApi = {
            nome: dadosDoFormulario.nome,
            email: dadosDoFormulario.email,
            senha: dadosDoFormulario.senha,
        };
        
        console.log('🎯 INICIANDO CADASTRO DO CLIENTE...');
        console.log('📦 Dados enviados:', dadosApi);
        console.log('🌐 URL da requisição: POST http://localhost:8080/clientes');
        
        try {
            console.log('🔄 Fazendo requisição...');
            const resposta = await api.post('/clientes', dadosApi);

            console.log('✅ RESPOSTA DA API CLIENTE:', resposta.data);

            alert('✅ Cliente cadastrado com sucesso!');
            limparCamposDoFormulario();
            
        } catch (erro) {
            console.error('❌ ERRO DETALHADO:', erro);

            if (erro.code === 'ERR_NETWORK') {
                alert('❌ Erro de conexão: API não está respondendo.');
            } else if (erro.response?.status === 404) {
                alert('❌ Endpoint /clientes não encontrado no servidor.');
            } else if (erro.response?.status === 500) {
                alert('❌ Erro interno no servidor.');
            } else {
                alert(`❌ Erro ao cadastrar cliente: ${erro.response?.data?.message || erro.message}`);
            }
        }
    }

    const aoEnviar = async (dados) => {
        await enviarDados(dados);
    };

    // 🔹 TESTAR GET /clientes
    const testarEndpointsAPI = async () => {
        console.log('🧪 Testando GET /clientes...');
        
        try {
            const resposta = await api.get('/clientes');
            console.log('✅ GET /clientes OK:', resposta.data);
            alert(`GET /clientes OK! ${resposta.data.length} clientes encontrados.`);
        } catch (erro) {
            console.error('❌ GET /clientes falhou:', erro);
            alert('❌ Erro ao testar GET /clientes. API pode estar offline.');
        }
    };

    // 🔹 TESTAR POST /clientes
    const testarPostEndpoints = async () => {
        console.log('🧪 Testando POST /clientes...');

        const dadosTeste = {
            nome: "Cliente Teste",
            email: "teste@email.com",
            senha: "123456"
        };
        
        try {
            const resposta = await api.post('/clientes', dadosTeste);
            console.log('✅ POST /clientes OK:', resposta.data);
            alert('POST /clientes OK! Cliente criado.');
        } catch (erro) {
            console.error('❌ POST /clientes falhou:', erro);
            alert('❌ Não foi possível realizar POST /clientes.');
        }
    };

    return (
        <div className="cadastro-container">
            <h1>👤 Cadastro de Cliente</h1>

            <div className="test-buttons">
                <button onClick={testarEndpointsAPI} className="test-btn">🧪 Testar GET /clientes</button>
                <button 
                    onClick={testarPostEndpoints} 
                    className="test-btn"
                    style={{background: '#28a745'}}
                >
                    🧪 Testar POST /clientes
                </button>
            </div>

            <div className="endpoint-info">
                <small><strong>Endpoint atual:</strong> POST /clientes</small>
            </div>

            <form noValidate onSubmit={lidarComEnvioFormulario(aoEnviar)}>
                
                <div className="campo">
                    <label>Nome:</label>
                    <input type="text" placeholder="Nome do cliente" {...registraCampo('nome')} />
                    {erroDoFormulario.nome && <span className="erro">{erroDoFormulario.nome.message}</span>}
                </div>

                <div className="campo">
                    <label>Email:</label>
                    <input type="email" placeholder="cliente@email.com" {...registraCampo('email')} />
                    {erroDoFormulario.email && <span className="erro">{erroDoFormulario.email.message}</span>}
                </div>

                <div className="campo">
                    <label>Senha:</label>
                    <input type="password" placeholder="Senha do cliente" {...registraCampo('senha')} />
                    {erroDoFormulario.senha && <span className="erro">{erroDoFormulario.senha.message}</span>}
                </div>

                <div className="campo">
                    <label>Confirmar senha:</label>
                    <input type="password" placeholder="Confirme a senha" {...registraCampo('confirmaSenha')} />
                    {erroDoFormulario.confirmaSenha && <span className="erro">{erroDoFormulario.confirmaSenha.message}</span>}
                </div>

                <button 
                    type="submit" 
                    disabled={estaEnviando}
                    className="submit-btn"
                >
                    {estaEnviando ? '🔄 Cadastrando...' : 'Cadastrar Cliente'}
                </button>
            </form>
        </div>
    );
}
