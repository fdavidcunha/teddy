import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import clienteService from '../services/clienteService';

const ClientContext = createContext();

export const useClient = () => {
  const context = useContext(ClientContext);
  if (!context) {
    throw new Error('useClient deve ser usado dentro de um ClientProvider');
  }
  return context;
};

export const ClientProvider = ({ children }) => {
  const [clientesSelecionados, setClientesSelecionados] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [estatisticas, setEstatisticas] = useState({
    total: 0,
    ativos: 0,
    inativos: 0,
    crescimento: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadClientes = useCallback(async (filters = {}) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await clienteService.getClientes(filters);
      setClientes(response.data || []);
      return response; // Retorna a resposta completa para a página de clientes
    } catch (err) {
      setError(err.message);
      console.error('Erro ao carregar clientes:', err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadStatistics = useCallback(async () => {
    try {
      const stats = await clienteService.getStatistics();
      setEstatisticas(stats);
    } catch (err) {
      console.error('Erro ao carregar estatísticas:', err);
    }
  }, []);

  const addCliente = useCallback(async (novoCliente) => {
    try {
      const clienteCriado = await clienteService.createCliente(novoCliente);
      setClientes(prev => [...prev, clienteCriado]);
      await loadStatistics(); // Recarregar estatísticas
      return clienteCriado;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [loadStatistics]);

  const updateCliente = useCallback(async (id, dadosAtualizados) => {
    try {
      const clienteAtualizado = await clienteService.updateCliente(id, dadosAtualizados);
      setClientes(prev => prev.map(cliente => 
        cliente.id === id ? clienteAtualizado : cliente
      ));
      await loadStatistics(); // Recarregar estatísticas
      return clienteAtualizado;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [loadStatistics]);

  const deleteCliente = useCallback(async (id) => {
    try {
      await clienteService.deleteCliente(id);
      setClientes(prev => prev.filter(cliente => cliente.id !== id));
      await loadStatistics(); // Recarregar estatísticas
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [loadStatistics]);

  const deleteClientes = useCallback(async (ids) => {
    try {
      await clienteService.deleteClientes(ids);
      setClientes(prev => prev.filter(cliente => !ids.includes(cliente.id)));
      await loadStatistics(); // Recarregar estatísticas
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [loadStatistics]);

  const updateStatusClientes = useCallback(async (ids, novoStatus) => {
    try {
      await clienteService.updateStatusClientes(ids, novoStatus);
      setClientes(prev => prev.map(cliente => 
        ids.includes(cliente.id) ? { ...cliente, ativo: novoStatus } : cliente
      ));
      await loadStatistics(); // Recarregar estatísticas
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [loadStatistics]);

  // Funções para gerenciar clientes selecionados
  const adicionarClienteSelecionado = useCallback((cliente) => {
    if (!clientesSelecionados.find(c => c.id === cliente.id)) {
      setClientesSelecionados(prev => [...prev, cliente]);
    }
  }, [clientesSelecionados]);

  const removerClienteSelecionado = useCallback((clienteId) => {
    setClientesSelecionados(prev => prev.filter(cliente => cliente.id !== clienteId));
  }, []);

  const limparClientesSelecionados = useCallback(() => {
    setClientesSelecionados([]);
  }, []);

  const atualizarClienteSelecionado = useCallback((clienteId, dadosAtualizados) => {
    setClientesSelecionados(prev => prev.map(cliente => 
      cliente.id === clienteId ? { ...cliente, ...dadosAtualizados } : cliente
    ));
  }, []);

  // Carregar dados iniciais
  useEffect(() => {
    const loadData = async () => {
      // Aguardar um pouco para o backend estar pronto
      await new Promise(resolve => setTimeout(resolve, 1000));
      await loadClientes();
      await loadStatistics();
    };
    
    loadData();
  }, [loadClientes, loadStatistics]);

  const value = {
    clientes,
    clientesSelecionados,
    estatisticas,
    isLoading,
    error,
    loadClientes,
    addCliente,
    updateCliente,
    deleteCliente,
    deleteClientes,
    updateStatusClientes,
    adicionarClienteSelecionado,
    removerClienteSelecionado,
    limparClientesSelecionados,
    atualizarClienteSelecionado
  };

  return (
    <ClientContext.Provider value={value}>
      {children}
    </ClientContext.Provider>
  );
};
