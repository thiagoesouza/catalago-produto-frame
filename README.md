# Catálogo de Produtos

Trabalho Final de Frameworks Web II (Unilavras) - aplicação full stack com React e Spring Boot.

A aplicação gerencia um catálogo de produtos organizados por categorias. O usuário se cadastra, faz login e, autenticado, pode criar, listar, editar e excluir produtos e categorias.

## Integrantes

- Andre Frieiro
- Thiago Elias de Souza

## Links

- Vídeo de demonstração: https://unilavrasedu-my.sharepoint.com/:v:/g/personal/thiagosadm_sou_unilavras_edu_br/IQBirweghO2WRKIWzwrHJ25kAR2qPWwhfD9z1ikxapA2qiA?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=bAcrCz
- Repositório: https://github.com/thiagoesouza/catalago-produto-frame.git

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Frontend | React, Vite, React Router, Axios, Material-UI |
| Backend | Java 25, Spring Boot 4, Spring Data JPA, Spring Security, JWT (jjwt), springdoc-openapi (Swagger) |
| Banco de dados | H2 em arquivo (padrão) ou PostgreSQL (perfil opcional) |

## Funcionalidades

- Cadastro e login de usuários com token JWT
- Rotas de CRUD protegidas: só usuários autenticados acessam
- CRUD completo de produtos (criar, listar, detalhar, editar, excluir)
- CRUD completo de categorias
- Relacionamento entre as entidades: cada produto pertence a uma categoria
- Filtro de produtos por categoria
- Indicadores de carregamento e mensagens de erro vindas da API
- Documentação da API com Swagger

## Estrutura do repositório

```
catalogo-fullstack/
|-- backend/     API REST em Spring Boot
|-- frontend/    Aplicação React
```

### Backend (`backend/src/main/java/br/edu/unilavras/catalogo`)

| Pacote | Responsabilidade |
|---|---|
| `controller` | Recebe as requisições HTTP e devolve as respostas |
| `service` | Regras de negócio |
| `repository` | Acesso a dados com Spring Data JPA |
| `model` | Entidades JPA: `Usuario`, `Categoria`, `Produto` |
| `dto` | Objetos de entrada e saída da API |
| `security` | Geração e validação do JWT, filtro de autenticação |
| `config` | Configuração de segurança, CORS, Swagger e dados iniciais |
| `exception` | Exceções da aplicação e tratamento global de erros |

### Frontend (`frontend/src`)

| Pasta | Responsabilidade |
|---|---|
| `pages` | Telas: Login, Registro, Início, Produtos, Formulário, Detalhes, Categorias |
| `components` | Componentes reutilizáveis: Layout, RotaProtegida, Carregando, MensagemErro, ConfirmarExclusao |
| `context` | `AuthContext`: estado de autenticação compartilhado |
| `services` | Chamadas à API com Axios |
| `utils` | Funções auxiliares (mensagens de erro, formatação de preço) |

## Como executar localmente

### Pré-requisitos

- JDK 25 ou superior
- Maven 3.9+
- Node.js 20+ e npm

### 1. Backend

```bash
cd backend
mvn spring-boot:run
```

A API sobe em `http://localhost:8080`. Na primeira execução, o banco H2 é criado em `backend/data/` e recebe algumas categorias e produtos de exemplo.

| Recurso | Endereço |
|---|---|
| Swagger UI | http://localhost:8080/swagger-ui.html |
| Console do H2 | http://localhost:8080/h2-console |

Para entrar no console do H2, use JDBC URL `jdbc:h2:file:./data/catalogo`, usuário `sa` e senha em branco.

### 2. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`. Cadastre um usuário na tela de registro para começar.

### Variáveis de ambiente

Todas são opcionais em desenvolvimento, pois têm valor padrão.

**Backend**

| Variável | Padrão | Descrição |
|---|---|---|
| `JWT_SECRET` | chave de desenvolvimento | Chave de assinatura do JWT (mínimo de 32 caracteres). Defina em produção. |
| `CORS_ORIGINS` | `http://localhost:5173` | Origens autorizadas a chamar a API, separadas por vírgula |

**Frontend** (arquivo `frontend/.env`, modelo em `.env.example`)

| Variável | Padrão | Descrição |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8080` | Endereço da API |

### Usando PostgreSQL (opcional)

Crie um banco chamado `catalogo` e execute o backend com o perfil `postgres`:

```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=postgres
```

As variáveis `DB_URL`, `DB_USER` e `DB_PASSWORD` permitem alterar a conexão. Os valores padrão são `jdbc:postgresql://localhost:5432/catalogo`, `postgres` e `postgres`.

## Endpoints da API

### Autenticação (públicos)

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/register` | Cadastra o usuário e devolve o token |
| POST | `/auth/login` | Autentica e devolve o token |

### Produtos (exigem `Authorization: Bearer <token>`)

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/produtos` | Lista os produtos (`?categoriaId=` filtra por categoria) |
| GET | `/api/produtos/{id}` | Busca um produto |
| GET | `/api/produtos/ate-preco/{precoMaximo}` | Lista produtos até o preço informado |
| POST | `/api/produtos` | Cria um produto |
| PUT | `/api/produtos/{id}` | Atualiza um produto |
| DELETE | `/api/produtos/{id}` | Exclui um produto |

### Categorias (exigem `Authorization: Bearer <token>`)

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/categorias` | Lista as categorias |
| GET | `/api/categorias/{id}` | Busca uma categoria |
| POST | `/api/categorias` | Cria uma categoria |
| PUT | `/api/categorias/{id}` | Atualiza uma categoria |
| DELETE | `/api/categorias/{id}` | Exclui uma categoria (recusado se houver produtos vinculados) |

### Testando pelo Swagger

1. Abra `http://localhost:8080/swagger-ui.html`.
2. Execute `POST /auth/register` ou `POST /auth/login` e copie o `token` da resposta.
3. Clique em **Authorize**, cole o token e confirme.
4. As rotas de produtos e categorias passam a funcionar.
