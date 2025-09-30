# Teddy CRM - Backend

API REST para sistema de gerenciamento de clientes construída com NestJS, TypeScript e PostgreSQL.

## 🚀 Tecnologias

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

## 🛠️ Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd teddy/backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

4. Execute as migrações do banco de dados:
```bash
npm run migration:run
```

## 🚀 Executando a aplicação

### Desenvolvimento
```bash
npm run start:dev
```

### Produção
```bash
npm run build
npm run start:prod
```

A aplicação estará disponível em `http://localhost:3000`

## 📚 Documentação da API

A documentação Swagger está disponível em:
- **Desenvolvimento**: `http://localhost:3000/api/docs`

## 🧪 Testes

### Testes unitários
```bash
npm run test
```

### Testes de integração
```bash
npm run test:e2e
```

### Cobertura de testes
```bash
npm run test:cov
```

## 🐳 Docker

### Executar com Docker Compose
```bash
# Na raiz do projeto
docker-compose up -d
```

### Build da imagem
```bash
docker build -t teddy-backend .
```

## 📊 Endpoints da API

### Clientes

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

### Filtros disponíveis

- `nome` - Filtro por nome (busca parcial)
- `ativo` - Filtro por status ativo/inativo
- `sortBy` - Campo para ordenação (nome, salario, valorEmpresa, dataCadastro)
- `sortOrder` - Direção da ordenação (ASC, DESC)
- `page` - Número da página
- `limit` - Itens por página

## 🏗️ Arquitetura

```
src/
├── config/          # Configurações da aplicação
├── controllers/     # Controladores REST
├── dto/            # Data Transfer Objects
├── entities/       # Entidades do banco de dados
├── modules/        # Módulos da aplicação
├── services/       # Lógica de negócio
└── main.ts         # Ponto de entrada da aplicação
```

## 🔧 Configuração do Banco de Dados

### Variáveis de ambiente necessárias:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_DATABASE=teddy_crm
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:5173
```

## 📈 Observabilidade

A aplicação inclui:

- **Logs estruturados** com Winston
- **Métricas** com Prometheus
- **Tracing** com OpenTelemetry
- **Health checks** para monitoramento

## 🚀 Deploy

### AWS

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