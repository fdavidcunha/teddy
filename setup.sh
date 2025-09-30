#!/bin/bash

echo "🚀 Configurando o projeto Teddy CRM..."

# Verificar se o Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js não está instalado. Por favor, instale o Node.js primeiro."
    exit 1
fi

echo "📦 Instalando dependências do frontend..."
npm install

echo "📦 Instalando dependências do backend..."
cd backend
npm install
cd ..

echo "🐘 Configurando PostgreSQL..."
echo "📝 Criando arquivo .env para o backend..."

# Criar arquivo .env para o backend
cat > backend/.env << EOF
# Configurações do Banco de Dados
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_DATABASE=teddy_crm

# Configurações da Aplicação
NODE_ENV=development
PORT=3000
FRONTEND_URL=http://localhost:5173

# Configurações AWS (para produção)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key

# Configurações de Observabilidade
PROMETHEUS_PORT=9090
JAEGER_ENDPOINT=http://localhost:14268/api/traces
OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4317
OTEL_SERVICE_NAME=teddy-crm-backend
OTEL_SERVICE_VERSION=1.0.0
EOF

echo "✅ Arquivo .env criado!"

echo "🐘 Iniciando PostgreSQL com Docker..."
# Tentar iniciar PostgreSQL com Docker
if command -v docker &> /dev/null; then
    echo "🐳 Iniciando PostgreSQL com Docker..."
    docker run --name teddy_postgres -e POSTGRES_DB=teddy_crm -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres:15-alpine || echo "⚠️  Container PostgreSQL já existe ou erro ao iniciar"
    
    echo "⏳ Aguardando PostgreSQL inicializar..."
    sleep 5
    
    echo "🌱 Populando banco com dados de exemplo..."
    cd backend
    npm run seed
    cd ..
    
    echo "✅ Setup concluído!"
    echo ""
    echo "🎯 Para rodar o projeto:"
    echo "   npm run dev:all"
    echo ""
    echo "🌐 Acessos:"
    echo "   Frontend: http://localhost:5173"
    echo "   Backend:  http://localhost:3001"
    echo "   API Docs: http://localhost:3001/api/docs"
else
    echo "⚠️  Docker não encontrado. Você precisará configurar o PostgreSQL manualmente."
    echo "📝 Configure o PostgreSQL e execute:"
    echo "   cd backend && npm run seed"
    echo ""
    echo "🎯 Para rodar o projeto:"
    echo "   npm run dev:all"
fi
