import { useForm } from 'react-hook-form';
import './style.css';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import api from '../../services/api';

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

export default function CadastroPage() {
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

    async function enviarDados(dadosDoFormulario) {
        const dadosApi = {
            nome: dadosDoFormulario.nome,
            email: dadosDoFormulario.email,
            senha: dadosDoFormulario.senha,
        };
        
        console.log('🎯 INICIANDO CADASTRO...');
        console.log('📦 Dados enviados:', dadosApi);
        console.log('🌐 URL da requisição: POST http://localhost:8080/usuario'); // ✅ MUDADO
        
        try {
            console.log('🔄 Fazendo requisição para API...');
            const resposta = await api.post('/usuario', dadosApi); // ✅ MUDADO: /usuario → /usuarios
            
            console.log('✅ RESPOSTA DA API:', {
                status: resposta.status,
                data: resposta.data,
                headers: resposta.headers
            });
            
            alert('✅ Usuário cadastrado com sucesso!');
            limparCamposDoFormulario();
            
        } catch (erro) {
            console.error('❌ ERRO DETALHADO:', {
                message: erro.message,
                code: erro.code,
                response: {
                    status: erro.response?.status,
                    data: erro.response?.data,
                    headers: erro.response?.headers
                },
                request: erro.request
            });
            
            // Mensagens de erro mais específicas
            if (erro.code === 'ERR_NETWORK') {
                alert('❌ Erro de conexão: Spring Boot não está respondendo. Verifique se está rodando na porta 8080.');
            } else if (erro.response?.status === 404) {
                alert('❌ Endpoint não encontrado: /usuario não existe no Spring Boot.');
            } else if (erro.response?.status === 500) {
                alert('❌ Erro interno no servidor: Verifique os logs do Spring Boot.');
            } else if (erro.response?.data?.message) {
                alert(`❌ Erro: ${erro.response.data.message}`);
            } else if (erro.response?.data) {
                // Tenta mostrar qualquer mensagem de erro do Spring Boot
                alert(`❌ Erro: ${JSON.stringify(erro.response.data)}`);
            } else {
                alert('❌ Erro ao cadastrar usuário: ' + erro.message);
            }
        }
    }

    const aoEnviar = async (dados) => {
        await enviarDados(dados);
    };

    // Função para testar a API manualmente - AGORA TESTA AMBOS OS ENDPOINTS
    const testarEndpointsAPI = async () => {
        console.log('🧪 TESTANDO ENDPOINTS DA API...');
        
        // Testa GET /usuarios
        try {
            console.log('🔄 Testando GET /usuario...');
            const resposta = await api.get('/usuario');
            console.log('✅ GET /usuario - SUCESSO:', resposta.data);
            alert(`✅ GET /usuario funciona! ${resposta.data.length} usuários encontrados.`);
        } catch (erro) {
            console.error('❌ GET /usuario - FALHOU:', erro);
            
            // Se /usuarios falhar, testa /usuario
            try {
                console.log('🔄 Tentando GET /usuari...');
                const resposta2 = await api.get('/usuario');
                console.log('✅ GET /usuario - SUCESSO:', resposta2.data);
                alert(`✅ GET /usuario funciona! ${resposta2.data.length} usuários. Use este endpoint.`);
            } catch (erro2) {
                console.error('❌ GET /usuario - TAMBÉM FALHOU:', erro2);
                alert('❌ Ambos endpoints falharam. Spring Boot pode estar offline.');
            }
        }
    };

    // Função para testar POST em ambos endpoints
    const testarPostEndpoints = async () => {
        const dadosTeste = {
            nome: "Usuário Teste",
            email: "teste@email.com",
            senha: "123456"
        };
        
        console.log('🧪 TESTANDO POST EM AMBOS ENDPOINTS...');
        
        // Testa POST /usuarios
        try {
            console.log('🔄 Testando POST /usuario...');
            const resposta = await api.post('/usuario', dadosTeste);
            console.log('✅ POST /usuario - SUCESSO:', resposta.data);
            alert('✅ POST /usuario funciona! Usuário criado.');
        } catch (erro) {
            console.error('❌ POST /usuario - FALHOU:', erro);
            
            // Testa POST /usuario
            try {
                console.log('🔄 Testando POST /usuario...');
                const resposta2 = await api.post('/usuario', dadosTeste);
                console.log('✅ POST /usuario - SUCESSO:', resposta2.data);
                alert('✅ POST /usuario funciona! Use este endpoint.');
            } catch (erro2) {
                console.error('❌ POST /usuario - TAMBÉM FALHOU:', erro2);
                alert('❌ Ambos POST endpoints falharam.');
            }
        }
    };

    return (
        <div className="cadastro-container">
            <h1>📝 Cadastro de Usuário</h1>

            {/* Botões de teste */}
            <div className="test-buttons">
                <button 
                    type="button" 
                    onClick={testarEndpointsAPI}
                    className="test-btn"
                >
                    🧪 Testar GET Endpoints
                </button>
                
                <button 
                    type="button" 
                    onClick={testarPostEndpoints}
                    className="test-btn"
                    style={{background: '#28a745'}}
                >
                    🧪 Testar POST Endpoints
                </button>
            </div>

            <div className="endpoint-info">
                <small>
                    <strong>Endpoint atual:</strong> POST /usuario
                </small>
            </div>

            <form noValidate onSubmit={lidarComEnvioFormulario(aoEnviar)}>
                <div className="campo">
                    <label htmlFor='campo-nome'>Nome:</label>
                    <input
                        type="text"
                        id='campo-nome'
                        placeholder='Ex.: Maria Silva'
                        {...registraCampo('nome')}
                    />
                    {erroDoFormulario.nome && (
                        <span className="erro">{erroDoFormulario.nome.message}</span>
                    )}
                </div>

                <div className="campo">
                    <label htmlFor='campo-email'>Email:</label>
                    <input
                        type="email"
                        id='campo-email'
                        placeholder='Ex.: usuario@gmail.com'
                        {...registraCampo('email')}
                    />
                    {erroDoFormulario.email && (
                        <span className="erro">{erroDoFormulario.email.message}</span>
                    )}
                </div>

                <div className="campo">
                    <label>Senha:</label>
                    <input
                        type="password"
                        placeholder='Mínimo 3 caracteres'
                        {...registraCampo('senha')}
                    />
                    {erroDoFormulario.senha && (
                        <span className="erro">{erroDoFormulario.senha.message}</span>
                    )}
                </div>

                <div className="campo">
                    <label>Confirmar Senha:</label>
                    <input
                        type="password"
                        placeholder='Digite a senha novamente'
                        {...registraCampo('confirmaSenha')}
                    />
                    {erroDoFormulario.confirmaSenha && (
                        <span className="erro">{erroDoFormulario.confirmaSenha.message}</span>
                    )}
                </div>
                
                <button 
                    type="submit" 
                    disabled={estaEnviando}
                    className="submit-btn"
                >
                    {estaEnviando ? '🔄 Cadastrando...' : '✅ Cadastrar Usuário'}
                </button>
            </form>
        </div>
    );
}