// front_end/src/page/CadrastroPage/index.jsx
// Página de cadastro de usuário com validação de formulário
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import api from '../../services/api';
import './style.css';

const schema = yup.object({
    nome: yup.string().required('O nome é obrigatório').min(3, 'Mínimo 3 caracteres'),
    email: yup.string().email('E-mail inválido').required('O e-mail é obrigatório'),
    senha: yup.string().min(3, 'Mínimo 3 caracteres').required('A senha é obrigatória'),
    confirmaSenha: yup.string()
        .oneOf([yup.ref('senha')], 'As senhas devem ser iguais')
        .required('Confirme a senha'),
});

export default function CadastroPage() {
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
        resolver: yupResolver(schema),
    });

    const onSubmit = async (data) => {
        try {
            const { nome, email, senha } = data;
            await api.post('/usuario', { nome, email, senha });
            alert('Usuário cadastrado com sucesso!');
            reset();
        } catch (erro) {
            const mensagem = erro.response?.data?.message || erro.message || 'Erro ao cadastrar';
            alert(`Erro: ${mensagem}`);
            console.error(erro);
        }
    };

    return (
        <div className="cadastro-container">
            <h1>Cadastro de Usuário</h1>

            <form noValidate onSubmit={handleSubmit(onSubmit)}>
                <div className="campo">
                    <label htmlFor='nome'>Nome:</label>
                    <input
                        type="text"
                        id='nome'
                        placeholder='Ex.: Maria Silva'
                        {...register('nome')}
                    />
                    {errors.nome && <span className="erro">{errors.nome.message}</span>}
                </div>

                <div className="campo">
                    <label htmlFor='email'>Email:</label>
                    <input
                        type="email"
                        id='email'
                        placeholder='Ex.: usuario@gmail.com'
                        {...register('email')}
                    />
                    {errors.email && <span className="erro">{errors.email.message}</span>}
                </div>

                <div className="campo">
                    <label htmlFor='senha'>Senha:</label>
                    <input
                        type="password"
                        id='senha'
                        placeholder='Mínimo 3 caracteres'
                        {...register('senha')}
                    />
                    {errors.senha && <span className="erro">{errors.senha.message}</span>}
                </div>

                <div className="campo">
                    <label htmlFor='confirmaSenha'>Confirmar Senha:</label>
                    <input
                        type="password"
                        id='confirmaSenha'
                        placeholder='Digite a senha novamente'
                        {...register('confirmaSenha')}
                    />
                    {errors.confirmaSenha && <span className="erro">{errors.confirmaSenha.message}</span>}
                </div>
                
                <button type="submit" disabled={isSubmitting} className="submit-btn">
                    {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
                </button>
            </form>
        </div>
    );
}