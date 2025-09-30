import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { ClientProvider, useClient } from '../contexts/ClientContext'
import clienteService from '../services/clienteService'

// Mock do clienteService
vi.mock('../services/clienteService', () => ({
  default: {
    getClientes: vi.fn(),
    getStatistics: vi.fn(),
    createCliente: vi.fn(),
    updateCliente: vi.fn(),
    deleteCliente: vi.fn(),
    deleteClientes: vi.fn(),
    updateStatusClientes: vi.fn()
  }
}))

const wrapper = ({ children }) => (
  <ClientProvider>{children}</ClientProvider>
)

describe('ClientContext', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Mock das respostas padrão
    clienteService.getClientes.mockResolvedValue({
      data: [
        { id: 1, nome: 'João Silva', salario: 5000, ativo: true },
        { id: 2, nome: 'Maria Santos', salario: 6000, ativo: false }
      ],
      total: 2
    })
    clienteService.getStatistics.mockResolvedValue({
      total: 2,
      ativos: 1,
      inativos: 1,
      crescimento: 0
    })
  })

  it('deve carregar dados iniciais', async () => {
    const { result } = renderHook(() => useClient(), { wrapper })

    // Aguardar o carregamento inicial
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 1100))
    })

    expect(clienteService.getClientes).toHaveBeenCalled()
    expect(clienteService.getStatistics).toHaveBeenCalled()
    expect(result.current.clientes).toHaveLength(2)
    expect(result.current.estatisticas.total).toBe(2)
  })

  it('deve adicionar cliente selecionado', () => {
    const { result } = renderHook(() => useClient(), { wrapper })
    const cliente = { id: 1, nome: 'João Silva' }

    act(() => {
      result.current.adicionarClienteSelecionado(cliente)
    })

    expect(result.current.clientesSelecionados).toContain(cliente)
  })

  it('não deve adicionar cliente duplicado', () => {
    const { result } = renderHook(() => useClient(), { wrapper })
    const cliente = { id: 1, nome: 'João Silva' }

    act(() => {
      result.current.adicionarClienteSelecionado(cliente)
    })

    act(() => {
      result.current.adicionarClienteSelecionado(cliente)
    })

    expect(result.current.clientesSelecionados).toHaveLength(1)
  })

  it('deve remover cliente selecionado', () => {
    const { result } = renderHook(() => useClient(), { wrapper })
    const cliente = { id: 1, nome: 'João Silva' }

    act(() => {
      result.current.adicionarClienteSelecionado(cliente)
      result.current.removerClienteSelecionado(1)
    })

    expect(result.current.clientesSelecionados).toHaveLength(0)
  })

  it('deve limpar todos os clientes selecionados', () => {
    const { result } = renderHook(() => useClient(), { wrapper })

    act(() => {
      result.current.adicionarClienteSelecionado({ id: 1, nome: 'João' })
      result.current.adicionarClienteSelecionado({ id: 2, nome: 'Maria' })
      result.current.limparClientesSelecionados()
    })

    expect(result.current.clientesSelecionados).toHaveLength(0)
  })

  it('deve atualizar cliente selecionado', () => {
    const { result } = renderHook(() => useClient(), { wrapper })
    const cliente = { id: 1, nome: 'João Silva', salario: 5000 }

    act(() => {
      result.current.adicionarClienteSelecionado(cliente)
      result.current.atualizarClienteSelecionado(1, { salario: 6000 })
    })

    const clienteAtualizado = result.current.clientesSelecionados.find(c => c.id === 1)
    expect(clienteAtualizado.salario).toBe(6000)
  })

  it('deve criar novo cliente', async () => {
    const { result } = renderHook(() => useClient(), { wrapper })
    const novoCliente = { nome: 'Novo Cliente', salario: 5000 }
    const clienteCriado = { id: 3, ...novoCliente }

    clienteService.createCliente.mockResolvedValue(clienteCriado)

    await act(async () => {
      await result.current.addCliente(novoCliente)
    })

    expect(clienteService.createCliente).toHaveBeenCalledWith(novoCliente)
    expect(clienteService.getStatistics).toHaveBeenCalled()
  })

  it('deve atualizar cliente existente', async () => {
    const { result } = renderHook(() => useClient(), { wrapper })
    const dadosAtualizados = { nome: 'João Atualizado' }
    const clienteAtualizado = { id: 1, ...dadosAtualizados }

    clienteService.updateCliente.mockResolvedValue(clienteAtualizado)

    await act(async () => {
      await result.current.updateCliente(1, dadosAtualizados)
    })

    expect(clienteService.updateCliente).toHaveBeenCalledWith(1, dadosAtualizados)
    expect(clienteService.getStatistics).toHaveBeenCalled()
  })

  it('deve deletar cliente', async () => {
    const { result } = renderHook(() => useClient(), { wrapper })

    clienteService.deleteCliente.mockResolvedValue()

    await act(async () => {
      await result.current.deleteCliente(1)
    })

    expect(clienteService.deleteCliente).toHaveBeenCalledWith(1)
    expect(clienteService.getStatistics).toHaveBeenCalled()
  })

  it('deve carregar clientes com filtros', async () => {
    const { result } = renderHook(() => useClient(), { wrapper })
    const filtros = { nome: 'João', ativo: true }

    await act(async () => {
      await result.current.loadClientes(filtros)
    })

    expect(clienteService.getClientes).toHaveBeenCalledWith(filtros)
  })
})
