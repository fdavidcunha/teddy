import React, { useState, useEffect } from 'react';
import clienteService from '../../services/clienteService';
import './styles/GrowthChart.css';

const GrowthChart = () => {
  const [growthData, setGrowthData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadGrowthData();
  }, []);

  const loadGrowthData = async () => {
    try {
      setIsLoading(true);
      const data = await clienteService.getGrowthData();
      setGrowthData(data);
    } catch (error) {
      console.error('Erro ao carregar dados de crescimento:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const maxQuantidade = Math.max(...growthData.map(d => d.quantidade), 1);

  // Calcula a altura das barras
  const calcularAlturaBarra = (quantidade) => {
    return (quantidade / maxQuantidade) * 100;
  };

  // Formata o mês para exibição
  const formatarMes = (mesAno) => {
    const [mes, ano] = mesAno.split('/');
    const meses = [
      'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
      'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
    ];
    return `${meses[parseInt(mes) - 1]}/${ano}`;
  };

  const totalCadastros = growthData.reduce((sum, item) => sum + item.quantidade, 0);
  const mediaMensal = growthData.length > 0 ? (totalCadastros / growthData.length).toFixed(2) : '0.00';

  if (isLoading) {
    return (
      <div className="growth-chart-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Carregando dados do gráfico...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="growth-chart-container">
      <div className="chart-header">
        <div className="header-content">
          <h2>Crescimento de Clientes</h2>
          <p>Evolução do cadastro de clientes ao longo do tempo</p>
        </div>
        
        <div className="chart-info">
          <div className="info-item">
            <span className="info-label">Período:</span>
            <span className="info-value">
              {growthData.length > 0 && 
                `${formatarMes(growthData[0].mesAno)} - ${formatarMes(growthData[growthData.length - 1].mesAno)}`
              }
            </span>
          </div>
          <div className="info-item">
            <span className="info-label">Total de Cadastros:</span>
            <span className="info-value">{totalCadastros}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Média Mensal:</span>
            <span className="info-value">{mediaMensal}</span>
          </div>
        </div>
      </div>
      
      <div className="chart-content">
        {growthData.length === 0 ? (
          <div className="no-data">
            <p>Nenhum dado disponível para exibir o gráfico</p>
          </div>
        ) : (
          <div className="chart-bars">
            {growthData.map((dado, index) => (
              <div key={dado.mesAno} className="bar-container">
                <div 
                  className="bar"
                  style={{ 
                    height: `${calcularAlturaBarra(dado.quantidade)}%`,
                    animationDelay: `${index * 0.1}s`
                  }}
                  title={`${formatarMes(dado.mesAno)}: ${dado.quantidade} cliente${dado.quantidade !== 1 ? 's' : ''}`}
                >
                  <span className="bar-value">{dado.quantidade}</span>
                </div>
                <div className="bar-label">{formatarMes(dado.mesAno)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GrowthChart;
