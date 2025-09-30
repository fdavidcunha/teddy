# Teddy CRM

Sistema completo de gerenciamento de clientes com frontend React e backend NestJS.

## 🚀 Tecnologias

### Frontend
- **React.js** - Biblioteca JavaScript para interfaces de usuário
- **Vite** - Build tool rápido e moderno
- **CSS3** - Estilização com animações e responsividade
- **React Router DOM** - Roteamento
- **Context API** - Gerenciamento de estado global

### Backend
- **Node.js** - Runtime JavaScript
- **NestJS** - Framework Node.js para aplicações escaláveis
- **TypeScript** - Superset do JavaScript com tipagem estática
- **PostgreSQL** - Banco de dados relacional
- **TypeORM** - ORM para TypeScript e JavaScript
- **Swagger** - Documentação automática da API
- **Docker** - Containerização
- **Jest** - Framework de testes

## 📋 Pré-requisitos

- Node.js >= 18.19.1
- npm >= 8.0.0
- PostgreSQL >= 13
- Docker (opcional)

## 🛠️ Instalação e Execução

### Opção 1: Docker Compose (Recomendado)

1. Clone o repositório:
```bash
git clone <repository-url>
cd teddy
```

2. Execute com Docker Compose:
```bash
docker-compose up -d
```

A aplicação estará disponível em:
- **Frontend**: `http://localhost:5173`
- **Backend**: `http://localhost:3000`
- **API Docs**: `http://localhost:3000/api/docs`

### Opção 2: Desenvolvimento Local

#### Backend

1. Entre na pasta do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
# Crie um arquivo .env com as configurações do banco
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_DATABASE=teddy_crm
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:5173
```

4. Execute o banco PostgreSQL (via Docker):
```bash
docker run --name teddy_postgres -e POSTGRES_DB=teddy_crm -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres:15-alpine
```

5. Popule o banco com dados de exemplo:
```bash
npm run seed
```

6. Execute o backend:
```bash
npm run start:dev
```

#### Frontend

1. Na pasta raiz do projeto:
```bash
npm install
```

2. Execute o frontend:
```bash
npm run dev
```

## 📊 Funcionalidades

### Frontend
- ✅ **Dashboard** com estatísticas e gráfico de crescimento
- ✅ **Listagem de clientes** com filtros e paginação
- ✅ **Cadastro e edição** de clientes
- ✅ **Seleção múltipla** de clientes
- ✅ **Ações em lote** (exclusão e alteração de status)
- ✅ **Ordenação** por nome, salário, valor da empresa e data
- ✅ **Filtros** por nome e status
- ✅ **Página de clientes selecionados**
- ✅ **Interface responsiva** e moderna
- ✅ **Animações** e transições suaves

### Backend
- ✅ **API REST** completa para clientes
- ✅ **CRUD** completo (Create, Read, Update, Delete)
- ✅ **Filtros e paginação** avançados
- ✅ **Validação** de dados com class-validator
- ✅ **Documentação** automática com Swagger
- ✅ **Testes** unitários e de integração
- ✅ **Docker** e Docker Compose
- ✅ **Estatísticas** e dados de crescimento
- ✅ **Ações em lote** para múltiplos clientes

## 🧪 Testes

### Backend
```bash
cd backend

# Testes unitários
npm test

# Testes de integração
npm run test:e2e

# Cobertura de testes
npm run test:cov
```

## 📚 Documentação da API

A documentação Swagger está disponível em:
- **Desenvolvimento**: `http://localhost:3000/api/docs`

### Endpoints Principais

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/clientes` | Listar clientes com filtros e paginação |
| GET | `/clientes/:id` | Obter cliente por ID |
| POST | `/clientes` | Criar novo cliente |
| PATCH | `/clientes/:id` | Atualizar cliente |
| DELETE | `/clientes/:id` | Excluir cliente |
| DELETE | `/clientes/batch` | Excluir múltiplos clientes |
| PATCH | `/clientes/batch/status` | Atualizar status de múltiplos clientes |
| GET | `/clientes/statistics` | Obter estatísticas dos clientes |
| GET | `/clientes/growth-data` | Obter dados de crescimento |

## 🏗️ Arquitetura

```
teddy/
├── src/                    # Frontend React
│   ├── components/         # Componentes reutilizáveis
│   ├── pages/             # Páginas da aplicação
│   ├── contexts/          # Contextos para estado global
│   ├── services/          # Serviços e utilitários
│   └── styles/            # Estilos CSS
├── backend/               # Backend NestJS
│   ├── src/
│   │   ├── config/        # Configurações
│   │   ├── controllers/   # Controladores REST
│   │   ├── dto/          # Data Transfer Objects
│   │   ├── entities/     # Entidades do banco
│   │   ├── modules/      # Módulos da aplicação
│   │   ├── services/     # Lógica de negócio
│   │   └── scripts/     # Scripts utilitários
│   └── test/             # Testes
├── docker-compose.yml     # Configuração Docker
└── README.md             # Este arquivo
```

## 🚀 Deploy

### AWS (Preparado para produção)

A aplicação está preparada para deploy na AWS com:

- **ECS** para containerização
- **RDS** para banco de dados PostgreSQL
- **CloudWatch** para logs e métricas
- **Application Load Balancer** para balanceamento

### Variáveis de ambiente para produção:

```env
NODE_ENV=production
DB_HOST=<rds-endpoint>
DB_USERNAME=<rds-username>
DB_PASSWORD=<rds-password>
DB_DATABASE=teddy_crm
AWS_REGION=us-east-1
```

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🎯 Próximos Passos

- [ ] Implementar autenticação e autorização
- [ ] Adicionar mais métricas e relatórios
- [ ] Implementar notificações
- [ ] Adicionar exportação de dados
- [ ] Implementar cache com Redis
- [ ] Adicionar mais testes E2E
- [ ] Implementar CI/CD pipeline