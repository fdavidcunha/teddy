import React, { useState, useMemo } from 'react';
import { useClient } from '../../contexts/ClientContext';
import './styles/ClientesSelecionados.css';

const ClientesSelecionados = () => {
  const { clientesSelecionados, removerClienteSelecionado, limparClientesSelecionados, atualizarClienteSelecionado } = useClient();
  const [filtro, setFiltro] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('');

  // Filtra os clientes selecionados
  const clientesFiltrados = useMemo(() => {
    return clientesSelecionados.filter(cliente => {
      const matchNome = cliente.nome.toLowerCase().includes(filtro.toLowerCase());
      const matchStatus = !filtroStatus || 
        (filtroStatus === 'ativo' && cliente.ativo) ||
        (filtroStatus === 'inativo' && !cliente.ativo);
      
      return matchNome && matchStatus;
    });
  }, [clientesSelecionados, filtro, filtroStatus]);

  const handleRemoverCliente = (clienteId) => {
    removerClienteSelecionado(clienteId);
  };

  const handleRemoverTodos = () => {
    if (window.confirm('Tem certeza que deseja remover todos os clientes selecionados?')) {
      limparClientesSelecionados();
    }
  };

  const handleAlterarStatusLote = (novoStatus) => {
    const acao = novoStatus ? 'ativar' : 'desativar';
    if (window.confirm(`Tem certeza que deseja ${acao} ${clientesSelecionados.length} cliente(s) selecionado(s)?`)) {
      clientesSelecionados.forEach(cliente => {
        atualizarClienteSelecionado(cliente.id, { ativo: novoStatus });
      });
    }
  };

  return (
    <div className="clientes-selecionados-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Clientes Selecionados</h1>
          <p>Visualize e gerencie os clientes que você selecionou</p>
        </div>
        <div className="header-actions">
          {clientesSelecionados.length > 0 && (
            <div className="bulk-actions">
              <button 
                className="btn-warning"
                onClick={() => handleAlterarStatusLote(true)}
                title="Ativar todos os clientes selecionados"
              >
                ✓ Ativar Todos
              </button>
              <button 
                className="btn-warning"
                onClick={() => handleAlterarStatusLote(false)}
                title="Desativar todos os clientes selecionados"
              >
                ✗ Desativar Todos
              </button>
              <button 
                className="btn-danger"
                onClick={handleRemoverTodos}
                title="Remover todos os clientes selecionados"
              >
                🗑 Remover Todos ({clientesSelecionados.length})
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar clientes selecionados..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>
        
        <div className="filter-actions">
          <select 
            className="filter-select"
            value={filtroStatus}
            onChange={(e) => setFiltroStatus(e.target.value)}
          >
            <option value="">Todos os status</option>
            <option value="ativo">Ativo</option>
            <option value="inativo">Inativo</option>
          </select>
        </div>
      </div>

      <div className="clientes-content">
        {clientesSelecionados.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>Nenhum cliente selecionado</h3>
            <p>Selecione clientes na página de Clientes para vê-los aqui</p>
            <a href="/admin/clientes" className="btn-primary">
              Ir para Clientes
            </a>
          </div>
        ) : clientesFiltrados.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>Nenhum cliente encontrado</h3>
            <p>Tente ajustar os filtros de busca</p>
          </div>
        ) : (
          <div className="clientes-grid">
            {clientesFiltrados.map((cliente) => (
              <div key={cliente.id} className="cliente-card">
                <button 
                  className="selection-btn selected"
                  onClick={() => handleRemoverCliente(cliente.id)}
                  title="Remover da seleção"
                >
                  ✓
                </button>
                
                <div className="cliente-header">
                  <div className="cliente-avatar">
                    {cliente.nome.charAt(0).toUpperCase()}
                  </div>
                  <div className="cliente-info">
                    <h3>{cliente.nome}</h3>
                    <p>Cliente desde {cliente.dataCadastro}</p>
                  </div>
                  <div className="cliente-status">
                    <span className={`status-badge ${cliente.ativo ? 'ativo' : 'inativo'}`}>
                      {cliente.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </div>
                </div>
                
                <div className="cliente-details">
                  <div className="detail-item">
                    <span className="label">Salário:</span>
                    <span className="value">R$ {cliente.salario?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Valor da Empresa:</span>
                    <span className="value">R$ {cliente.valorEmpresa?.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Data de Cadastro:</span>
                    <span className="value">{cliente.dataCadastro}</span>
                  </div>
                </div>
                
                <div className="cliente-actions">
                  <button 
                    className="btn-danger"
                    onClick={() => handleRemoverCliente(cliente.id)}
                  >
                    Remover da Seleção
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientesSelecionados;
