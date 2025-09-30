const API_BASE_URL = 'http://localhost:3001';

class ClienteService {
  async getClientes(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.nome) params.append('nome', filters.nome);
      if (filters.ativo !== undefined && filters.ativo !== '') params.append('ativo', filters.ativo);
      if (filters.sortBy) params.append('sortBy', filters.sortBy);
      if (filters.sortOrder) params.append('sortOrder', filters.sortOrder);
      if (filters.page) params.append('page', filters.page);
      if (filters.limit) params.append('limit', filters.limit);

      const response = await fetch(`${API_BASE_URL}/clientes?${params}`);
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Erro na resposta:', response.status, errorText);
        throw new Error(`Erro ao buscar clientes: ${response.status} - ${errorText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Erro na requisição:', error);
      throw new Error('Erro ao buscar clientes: ' + error.message);
    }
  }

  async getCliente(id) {
    const response = await fetch(`${API_BASE_URL}/clientes/${id}`);
    if (!response.ok) {
      throw new Error('Erro ao buscar cliente');
    }
    return response.json();
  }

  async createCliente(cliente) {
    try {
      const response = await fetch(`${API_BASE_URL}/clientes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cliente),
      });
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Erro na resposta:', response.status, errorText);
        throw new Error(`Erro ao criar cliente: ${response.status} - ${errorText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Erro na requisição:', error);
      throw new Error('Erro ao criar cliente: ' + error.message);
    }
  }

  async updateCliente(id, cliente) {
    const response = await fetch(`${API_BASE_URL}/clientes/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cliente),
    });
    if (!response.ok) {
      throw new Error('Erro ao atualizar cliente');
    }
    return response.json();
  }

  async deleteCliente(id) {
    const response = await fetch(`${API_BASE_URL}/clientes/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Erro ao excluir cliente');
    }
  }

  async deleteClientes(ids) {
    const response = await fetch(`${API_BASE_URL}/clientes/batch`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ids }),
    });
    if (!response.ok) {
      throw new Error('Erro ao excluir clientes');
    }
  }

  async updateStatusClientes(ids, ativo) {
    const response = await fetch(`${API_BASE_URL}/clientes/batch/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ids, ativo }),
    });
    if (!response.ok) {
      throw new Error('Erro ao atualizar status dos clientes');
    }
  }

  async getStatistics() {
    try {
      const response = await fetch(`${API_BASE_URL}/clientes/statistics`);
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Erro na resposta:', response.status, errorText);
        throw new Error(`Erro ao buscar estatísticas: ${response.status} - ${errorText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Erro na requisição:', error);
      throw new Error('Erro ao buscar estatísticas: ' + error.message);
    }
  }

  async getGrowthData() {
    try {
      const response = await fetch(`${API_BASE_URL}/clientes/growth-data`);
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Erro na resposta:', response.status, errorText);
        throw new Error(`Erro ao buscar dados de crescimento: ${response.status} - ${errorText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Erro na requisição:', error);
      throw new Error('Erro ao buscar dados de crescimento: ' + error.message);
    }
  }
}

export default new ClienteService();
