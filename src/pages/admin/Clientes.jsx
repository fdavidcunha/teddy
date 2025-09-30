import React, { useState, useMemo, useEffect } from 'react';
import { useClient } from '../../contexts/ClientContext';
import ClientModal from '../../components/ui/ClientModal';
import Pagination from '../../components/ui/Pagination';
import './styles/Clientes.css';

const Clientes = () => {
  const { 
    clientes, 
    clientesSelecionados, 
    isLoading: contextLoading,
    error,
    loadClientes,
    addCliente, 
    updateCliente, 
    deleteCliente, 
    deleteClientes, 
    updateStatusClientes, 
    adicionarClienteSelecionado, 
    removerClienteSelecionado 
  } = useClient();
  
  const [filtro, setFiltro] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('');
  const [mostrarModal, setMostrarModal] = useState(false);
  const [clienteEditando, setClienteEditando] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSaving, setIsSaving] = useState(false);
  const [sortField, setSortField] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const itemsPerPage = 9;

  // Carregar clientes quando filtros mudarem
  useEffect(() => {
    const filters = {
      nome: filtro || undefined,
      ativo: filtroStatus === 'ativo' ? true : filtroStatus === 'inativo' ? false : undefined,
      sortBy: sortField || undefined,
      sortOrder: sortDirection.toUpperCase(),
      page: currentPage,
      limit: itemsPerPage
    };

    loadClientes(filters).then(response => {
      if (response) {
        setTotalPages(Math.ceil(response.total / itemsPerPage));
        setTotalItems(response.total);
      }
    });
  }, [filtro, filtroStatus, sortField, sortDirection, currentPage, loadClientes]);

  // Reset página quando filtros mudarem
  useEffect(() => {
    setCurrentPage(1);
  }, [filtro, filtroStatus, sortField, sortDirection]);

  // Os clientes já vêm paginados da API
  const clientesPaginados = clientes;

  const handleSalvarCliente = async (dadosCliente) => {
    setIsSaving(true);
    
    try {
      if (clienteEditando) {
        // Editar cliente existente
        await updateCliente(clienteEditando.id, dadosCliente);
      } else {
        // Adicionar novo cliente
        await addCliente(dadosCliente);
      }
      setClienteEditando(null);
      setMostrarModal(false);
    } catch (error) {
      console.error('Erro ao salvar cliente:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditarCliente = (cliente) => {
    setClienteEditando(cliente);
    setMostrarModal(true);
  };

  const handleExcluirCliente = async (clienteId) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      try {
        await deleteCliente(clienteId);
      } catch (error) {
        console.error('Erro ao excluir cliente:', error);
      }
    }
  };

  const handleAbrirModal = () => {
    setClienteEditando(null);
    setMostrarModal(true);
  };

  const handleFecharModal = () => {
    setMostrarModal(false);
    setClienteEditando(null);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Scroll para o topo da lista
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelecionarCliente = (clienteId) => {
    const cliente = clientes.find(c => c.id === clienteId);
    const isSelected = clientesSelecionados.some(c => c.id === clienteId);
    
    if (isSelected) {
      removerClienteSelecionado(clienteId);
    } else {
      adicionarClienteSelecionado(cliente);
    }
  };

  const handleSelecionarTodos = () => {
    const todosSelecionados = clientesPaginados.every(cliente => 
      clientesSelecionados.some(c => c.id === cliente.id)
    );
    
    if (todosSelecionados) {
      clientesPaginados.forEach(cliente => removerClienteSelecionado(cliente.id));
    } else {
      clientesPaginados.forEach(cliente => adicionarClienteSelecionado(cliente));
    }
  };

  const handleAlterarStatusLote = async (novoStatus) => {
    const acao = novoStatus ? 'ativar' : 'desativar';
    if (window.confirm(`Tem certeza que deseja ${acao} ${clientesSelecionados.length} cliente(s) selecionado(s)?`)) {
      try {
        const ids = clientesSelecionados.map(c => c.id);
        await updateStatusClientes(ids, novoStatus);
      } catch (error) {
        console.error('Erro ao alterar status dos clientes:', error);
      }
    }
  };

  const handleExcluirLote = async () => {
    if (window.confirm(`Tem certeza que deseja excluir ${clientesSelecionados.length} cliente(s) selecionado(s)? Esta ação não pode ser desfeita.`)) {
      try {
        const ids = clientesSelecionados.map(c => c.id);
        await deleteClientes(ids);
      } catch (error) {
        console.error('Erro ao excluir clientes:', error);
      }
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      // Se já está ordenando por este campo, inverte a direção
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // Se é um novo campo, define como ascendente
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return (
    <div className="clientes-page">
      <div className="page-header">
        <div className="header-content">
          <h1>Gerenciar Clientes</h1>
          <p>Visualize, adicione, edite e exclua clientes</p>
        </div>
        <div className="header-actions">
          {clientesPaginados.length > 0 && (
            <button 
              className="btn-secondary"
              onClick={handleSelecionarTodos}
            >
              {clientesPaginados.every(cliente => clientesSelecionados.some(c => c.id === cliente.id)) ? 'Desselecionar Todos' : 'Selecionar Todos'}
            </button>
          )}
          {clientesSelecionados.length > 0 && (
            <div className="bulk-actions">
              <button 
                className="btn-warning"
                onClick={() => handleAlterarStatusLote(true)}
                title="Ativar clientes selecionados"
              >
                ✓ Ativar
              </button>
              <button 
                className="btn-warning"
                onClick={() => handleAlterarStatusLote(false)}
                title="Desativar clientes selecionados"
              >
                ✗ Desativar
              </button>
              <button 
                className="btn-danger"
                onClick={handleExcluirLote}
                title="Excluir clientes selecionados"
              >
                🗑 Excluir ({clientesSelecionados.length})
              </button>
            </div>
          )}
          <button 
            className="btn-primary"
            onClick={handleAbrirModal}
          >
            + Novo Cliente
          </button>
        </div>
      </div>

      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar clientes..."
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

      {totalItems > 0 && (
        <div className="sort-section">
          <div className="sort-controls">
            <span className="sort-label">Ordenar por:</span>
            <button 
              className={`sort-btn ${sortField === 'nome' ? 'active' : ''}`}
              onClick={() => handleSort('nome')}
            >
              Nome {sortField === 'nome' && (sortDirection === 'asc' ? '↑' : '↓')}
            </button>
            <button 
              className={`sort-btn ${sortField === 'salario' ? 'active' : ''}`}
              onClick={() => handleSort('salario')}
            >
              Salário {sortField === 'salario' && (sortDirection === 'asc' ? '↑' : '↓')}
            </button>
            <button 
              className={`sort-btn ${sortField === 'valorEmpresa' ? 'active' : ''}`}
              onClick={() => handleSort('valorEmpresa')}
            >
              Valor da Empresa {sortField === 'valorEmpresa' && (sortDirection === 'asc' ? '↑' : '↓')}
            </button>
            <button 
              className={`sort-btn ${sortField === 'dataCadastro' ? 'active' : ''}`}
              onClick={() => handleSort('dataCadastro')}
            >
              Data de Cadastro {sortField === 'dataCadastro' && (sortDirection === 'asc' ? '↑' : '↓')}
            </button>
          </div>
        </div>
      )}

      <div className="clientes-content">
        {contextLoading ? (
          <div className="loading-state">
            <div className="loading-spinner"></div>
            <p>Carregando...</p>
          </div>
        ) : totalItems === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <h3>Nenhum cliente encontrado</h3>
            <p>
              {clientes.length === 0 
                ? "Comece adicionando seu primeiro cliente"
                : "Tente ajustar os filtros de busca"
              }
            </p>
            {clientes.length === 0 && (
              <button 
                className="btn-primary"
                onClick={handleAbrirModal}
              >
                Adicionar Primeiro Cliente
              </button>
            )}
          </div>
        ) : (
          <div className="clientes-grid">
            {clientesPaginados.map((cliente) => (
              <div key={cliente.id} className="cliente-card">
                <button 
                  className={`selection-btn ${clientesSelecionados.some(c => c.id === cliente.id) ? 'selected' : ''}`}
                  onClick={() => handleSelecionarCliente(cliente.id)}
                  title={clientesSelecionados.some(c => c.id === cliente.id) ? 'Desselecionar' : 'Selecionar'}
                >
                  {clientesSelecionados.some(c => c.id === cliente.id) ? '✓' : '+'}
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
                    className="btn-secondary"
                    onClick={() => handleEditarCliente(cliente)}
                  >
                    Editar
                  </button>
                  <button 
                    className="btn-danger"
                    onClick={() => handleExcluirCliente(cliente.id)}
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ClientModal
        isOpen={mostrarModal}
        onClose={handleFecharModal}
        onSave={handleSalvarCliente}
        client={clienteEditando}
        isLoading={isSaving}
      />

      {totalItems > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
        />
      )}
    </div>
  );
};

export default Clientes;
