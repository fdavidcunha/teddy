import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Dashboard from '../pages/admin/Dashboard'
import { ClientProvider, useClient } from '../contexts/ClientContext'

// Mock do ClientContext
const mockClientContext = {
  estatisticas: {
    total: 10,
    ativos: 7,
    inativos: 3,
    crescimento: 50
  },
  isLoading: false,
  error: null
}

vi.mock('../contexts/ClientContext', () => ({
  useClient: () => mockClientContext,
  ClientProvider: ({ children }) => children
}))

// Mock do GrowthChart
vi.mock('../components/ui/GrowthChart', () => ({
  default: () => <div data-testid="growth-chart">Growth Chart</div>
}))

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      <ClientProvider>
        {component}
      </ClientProvider>
    </BrowserRouter>
  )
}

describe('Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve renderizar o título do dashboard', () => {
    renderWithRouter(<Dashboard />)
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Bem-vindo ao sistema de gerenciamento de clientes')).toBeInTheDocument()
  })

  it('deve exibir estatísticas corretas', () => {
    renderWithRouter(<Dashboard />)
    
    expect(screen.getByText('Total de Clientes')).toBeInTheDocument()
    expect(screen.getByText('10')).toBeInTheDocument()
    
    expect(screen.getByText('Clientes Ativos')).toBeInTheDocument()
    expect(screen.getByText('7')).toBeInTheDocument()
    
    expect(screen.getByText('Clientes Inativos')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    
    expect(screen.getByText('Crescimento')).toBeInTheDocument()
    expect(screen.getByText('+50%')).toBeInTheDocument()
  })

  it('deve renderizar o componente GrowthChart', () => {
    renderWithRouter(<Dashboard />)
    
    expect(screen.getByTestId('growth-chart')).toBeInTheDocument()
  })

  it('deve ter ícones corretos para cada estatística', () => {
    renderWithRouter(<Dashboard />)
    
    expect(screen.getByText('👥')).toBeInTheDocument() // Total
    expect(screen.getByText('📊')).toBeInTheDocument() // Ativos
    expect(screen.getByText('❌')).toBeInTheDocument() // Inativos
    expect(screen.getByText('📈')).toBeInTheDocument() // Crescimento
  })
})
