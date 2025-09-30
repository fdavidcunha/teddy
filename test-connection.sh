#!/bin/bash

echo "🧪 Testando conexão entre Frontend e Backend..."

echo "📊 Testando API de estatísticas..."
STATS_RESPONSE=$(curl -s -w "%{http_code}" http://localhost:3001/clientes/statistics)
STATS_CODE="${STATS_RESPONSE: -3}"
STATS_BODY="${STATS_RESPONSE%???}"

if [ "$STATS_CODE" = "200" ]; then
    echo "✅ Estatísticas: OK"
    echo "   Resposta: $STATS_BODY"
else
    echo "❌ Estatísticas: ERRO ($STATS_CODE)"
fi

echo ""
echo "📈 Testando API de crescimento..."
GROWTH_RESPONSE=$(curl -s -w "%{http_code}" http://localhost:3001/clientes/growth-data)
GROWTH_CODE="${GROWTH_RESPONSE: -3}"
GROWTH_BODY="${GROWTH_RESPONSE%???}"

if [ "$GROWTH_CODE" = "200" ]; then
    echo "✅ Crescimento: OK"
    echo "   Resposta: $GROWTH_BODY"
else
    echo "❌ Crescimento: ERRO ($GROWTH_CODE)"
fi

echo ""
echo "👥 Testando API de clientes..."
CLIENTES_RESPONSE=$(curl -s -w "%{http_code}" http://localhost:3001/clientes)
CLIENTES_CODE="${CLIENTES_RESPONSE: -3}"
CLIENTES_BODY="${CLIENTES_RESPONSE%???}"

if [ "$CLIENTES_CODE" = "200" ]; then
    echo "✅ Clientes: OK"
    echo "   Total de clientes: $(echo $CLIENTES_BODY | grep -o '"total":[0-9]*' | cut -d':' -f2)"
else
    echo "❌ Clientes: ERRO ($CLIENTES_CODE)"
fi

echo ""
echo "🌐 Testando CORS..."
CORS_RESPONSE=$(curl -s -H "Origin: http://localhost:5173" -I http://localhost:3001/clientes/statistics | grep -i "access-control-allow-origin")

if [ -n "$CORS_RESPONSE" ]; then
    echo "✅ CORS: OK"
    echo "   Headers: $CORS_RESPONSE"
else
    echo "❌ CORS: ERRO"
fi

echo ""
echo "🎯 Resumo:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:3001"
echo "   API Docs: http://localhost:3001/api/docs"
