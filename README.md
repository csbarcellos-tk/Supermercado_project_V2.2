# CD de Sabá - Sistema de Gestão

## ⚙️ Configuração

### 1. Banco de Dados

```sql
CREATE DATABASE equipe;
```

Configure as credenciais em `back_end/back_end/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/equipe
spring.datasource.username=seu_usuario
spring.datasource.password=sua_senha
```

### 2. Back-end

```cmd
cd back_end\back_end
mvnw spring-boot:run
```
O servidor inicia em `http://localhost:8080`

### 3. Front-end

```cmd
cd front_end
npm install
npm run dev
```
O site abre em `http://localhost:5173`

## 🔑 Acesso Administrativo

### Primeiro Acesso - Criar Funcionário

Use o Insomnia criar o primeiro funcionário:

```json
POST http://localhost:8080/funcionarios
Content-Type: application/json

{
  "nome": "Admin",
  "email": "admin@teste.com",
  "senha": "123456",
  "cargo": "Administrador",
  "dataAdmissao": "2024-01-15",
  "salario": 5000.00
}
```
### Login no Site

1. Acesse o site em `http://localhost:5173`
2. Faça login com:
   - **Email:** `admin@teste.com`
   - **Senha:** `123456`
3. Você será redirecionado para `/admin/dashboard`

## 🛠️ Comandos Úteis

**Front-end:**
- `npm run dev` - Servidor desenvolvimento
- `npm run build` - Build produção
- `npm run preview` - Preview do build

**Back-end:**
- `mvnw clean install` - Compilar projeto
- `mvnw spring-boot:run` - Executar aplicação
- `mvnw test` - Rodar testes

## 📝 Endpoints da API

### Autenticação
- `POST /auth/login` - Login de funcionário
  ```json
  {
    "email": "admin@teste.com",
    "senha": "123456"
  }
  ```
  Retorna: `{ "token": "...", "funcionario": {...} }`

### Funcionários
- `GET /funcionarios` - Listar todos os funcionários
- `GET /funcionarios/{id}` - Buscar funcionário por ID
- `POST /funcionarios` - Criar funcionário (senha é criptografada automaticamente)
  ```json
  {
    "nome": "Nome Completo",
    "email": "email@exemplo.com",
    "senha": "senha123",
    "cargo": "Cargo",
    "dataAdmissao": "2024-01-15",
    "salario": 5000.00
  }
  ```
- `PUT /funcionarios/{id}` - Atualizar funcionário
- `DELETE /funcionarios/{id}` - Remover funcionário

## 🔐 Segurança

- Senhas são criptografadas com **BCrypt** antes de salvar no banco
- Token JWT simulado para autenticação (em produção, implementar JWT real)
- CORS configurado para desenvolvimento (restringir em produção)
- Rotas administrativas protegidas com `PrivateRoute`

