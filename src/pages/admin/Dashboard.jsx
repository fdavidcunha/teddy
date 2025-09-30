import React from 'react';
import { useClient } from '../../contexts/ClientContext';
import GrowthChart from '../../components/ui/GrowthChart';
import './styles/Dashboard.css';

const Dashboard = () => {
  const { estatisticas } = useClient();
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Bem-vindo ao sistema de gerenciamento de clientes</p>
      </div>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>Total de Clientes</h3>
            <p className="stat-number">{estatisticas.total}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>Clientes Ativos</h3>
            <p className="stat-number">{estatisticas.ativos}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <h3>Clientes Inativos</h3>
            <p className="stat-number">{estatisticas.inativos}</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-content">
            <h3>Crescimento</h3>
            <p className="stat-number">{estatisticas.crescimento >= 0 ? '+' : ''}{estatisticas.crescimento}%</p>
          </div>
        </div>
      </div>
      
      <GrowthChart />
    </div>
  );
};

export default Dashboard;

