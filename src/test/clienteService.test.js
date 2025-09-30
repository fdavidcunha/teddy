import { describe, it, expect, vi, beforeEach } from 'vitest'
import clienteService from '../services/clienteService'

// Mock do fetch
global.fetch = vi.fn()

describe('clienteService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getClientes', () => {
    it('deve buscar clientes com filtros', async () => {
      const mockResponse = {
        data: [
          { id: 1, nome: 'João Silva', salario: 5000, ativo: true },
          { id: 2, nome: 'Maria Santos', salario: 6000, ativo: false }
        ],
        total: 2,
        page: 1,
        limit: 10
      }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      })

      const result = await clienteService.getClientes({ nome: 'João' })

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/clientes?nome=Jo%C3%A3o')
      expect(result).toEqual(mockResponse)
    })

    it('deve buscar clientes com filtro de status', async () => {
      const mockResponse = {
        data: [{ id: 1, nome: 'João Silva', ativo: true }],
        total: 1,
        page: 1,
        limit: 10
      }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      })

      await clienteService.getClientes({ ativo: true })

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/clientes?ativo=true')
    })

    it('deve buscar clientes com ordenação', async () => {
      const mockResponse = { data: [], total: 0, page: 1, limit: 10 }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      })

      await clienteService.getClientes({ sortBy: 'nome', sortOrder: 'ASC' })

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/clientes?sortBy=nome&sortOrder=ASC')
    })

    it('deve buscar clientes com paginação', async () => {
      const mockResponse = { data: [], total: 0, page: 2, limit: 5 }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      })

      await clienteService.getClientes({ page: 2, limit: 5 })

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/clientes?page=2&limit=5')
    })

    it('deve tratar erro de resposta', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        text: () => Promise.resolve('Erro interno')
      })

      await expect(clienteService.getClientes()).rejects.toThrow('Erro ao buscar clientes: 500 - Erro interno')
    })

    it('deve tratar erro de rede', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'))

      await expect(clienteService.getClientes()).rejects.toThrow('Erro ao buscar clientes: Network error')
    })
  })

  describe('createCliente', () => {
    it('deve criar um novo cliente', async () => {
      const novoCliente = {
        nome: 'João Silva',
        salario: 5000,
        valorEmpresa: 150000,
        ativo: true
      }

      const mockResponse = { id: 1, ...novoCliente }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      })

      const result = await clienteService.createCliente(novoCliente)

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/clientes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(novoCliente)
      })
      expect(result).toEqual(mockResponse)
    })

    it('deve tratar erro ao criar cliente', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
        text: () => Promise.resolve('Erro de validação')
      })

      await expect(clienteService.createCliente({})).rejects.toThrow('Erro ao criar cliente: 400 - Erro de validação')
    })
  })

  describe('updateCliente', () => {
    it('deve atualizar um cliente existente', async () => {
      const dadosAtualizados = { nome: 'João Silva Atualizado' }
      const mockResponse = { id: 1, ...dadosAtualizados }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse)
      })

      const result = await clienteService.updateCliente(1, dadosAtualizados)

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/clientes/1', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dadosAtualizados)
      })
      expect(result).toEqual(mockResponse)
    })
  })

  describe('deleteCliente', () => {
    it('deve deletar um cliente', async () => {
      fetch.mockResolvedValueOnce({
        ok: true
      })

      await clienteService.deleteCliente(1)

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/clientes/1', {
        method: 'DELETE'
      })
    })
  })

  describe('getStatistics', () => {
    it('deve buscar estatísticas', async () => {
      const mockStats = {
        total: 10,
        ativos: 7,
        inativos: 3,
        crescimento: 50
      }

      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockStats)
      })

      const result = await clienteService.getStatistics()

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/clientes/statistics')
      expect(result).toEqual(mockStats)
    })
  })

  describe('getGrowthData', () => {
    it('deve buscar dados de crescimento', async () => {
      const mockData = [
        { mesAno: '04/2025', quantidade: 1 },
        { mesAno: '05/2025', quantidade: 1 }
      ]

      fetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockData)
      })

      const result = await clienteService.getGrowthData()

      expect(fetch).toHaveBeenCalledWith('http://localhost:3001/clientes/growth-data')
      expect(result).toEqual(mockData)
    })
  })
})
