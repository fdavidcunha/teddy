import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import GrowthChart from '../components/ui/GrowthChart'
import clienteService from '../services/clienteService'

// Mock do clienteService
vi.mock('../services/clienteService', () => ({
  default: {
    getGrowthData: vi.fn()
  }
}))

describe('GrowthChart', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve exibir loading inicial', () => {
    clienteService.getGrowthData.mockImplementation(() => new Promise(() => {}))
    
    render(<GrowthChart />)
    
    expect(screen.getByText('Carregando dados do gráfico...')).toBeInTheDocument()
  })

  it('deve renderizar dados do gráfico corretamente', async () => {
    const mockData = [
      { mesAno: '04/2025', quantidade: 1 },
      { mesAno: '05/2025', quantidade: 2 },
      { mesAno: '06/2025', quantidade: 3 }
    ]

    clienteService.getGrowthData.mockResolvedValue(mockData)

    render(<GrowthChart />)

    await waitFor(() => {
      expect(screen.getByText('Crescimento de Clientes')).toBeInTheDocument()
      expect(screen.getByText('Evolução do cadastro de clientes ao longo do tempo')).toBeInTheDocument()
    })

    // Verificar informações do gráfico
    expect(screen.getByText('Abr/2025 - Jun/2025')).toBeInTheDocument()
    expect(screen.getByText('6')).toBeInTheDocument() // Total de cadastros
    expect(screen.getByText('2.00')).toBeInTheDocument() // Média mensal

    // Verificar barras do gráfico
    expect(screen.getByText('Abr/2025')).toBeInTheDocument()
    expect(screen.getByText('Mai/2025')).toBeInTheDocument()
    expect(screen.getByText('Jun/2025')).toBeInTheDocument()

    // Verificar valores nas barras
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('deve exibir mensagem quando não há dados', async () => {
    clienteService.getGrowthData.mockResolvedValue([])

    render(<GrowthChart />)

    await waitFor(() => {
      expect(screen.getByText('Nenhum dado disponível para exibir o gráfico')).toBeInTheDocument()
    })
  })

  it('deve calcular média mensal corretamente', async () => {
    const mockData = [
      { mesAno: '01/2025', quantidade: 5 },
      { mesAno: '02/2025', quantidade: 3 },
      { mesAno: '03/2025', quantidade: 2 }
    ]

    clienteService.getGrowthData.mockResolvedValue(mockData)

    render(<GrowthChart />)

    await waitFor(() => {
      expect(screen.getByText('10')).toBeInTheDocument() // Total
      expect(screen.getByText('3.33')).toBeInTheDocument() // Média mensal (10/3 = 3.33)
    })
  })

  it('deve tratar erro ao carregar dados', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    clienteService.getGrowthData.mockRejectedValue(new Error('Erro de rede'))

    render(<GrowthChart />)

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('Erro ao carregar dados de crescimento:', expect.any(Error))
    })

    consoleSpy.mockRestore()
  })

  it('deve formatar meses corretamente', async () => {
    const mockData = [
      { mesAno: '01/2025', quantidade: 1 },
      { mesAno: '12/2024', quantidade: 1 }
    ]

    clienteService.getGrowthData.mockResolvedValue(mockData)

    render(<GrowthChart />)

    await waitFor(() => {
      expect(screen.getByText('Jan/2025')).toBeInTheDocument()
      expect(screen.getByText('Dez/2024')).toBeInTheDocument()
    })
  })

  it('deve calcular altura das barras corretamente', async () => {
    const mockData = [
      { mesAno: '01/2025', quantidade: 1 },
      { mesAno: '02/2025', quantidade: 5 }
    ]

    clienteService.getGrowthData.mockResolvedValue(mockData)

    render(<GrowthChart />)

    await waitFor(() => {
      const barras = screen.getAllByText('1')
      expect(barras).toHaveLength(1)
    })
  })
})
