import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions, Like, Between } from 'typeorm';
import { Cliente } from '../entities/cliente.entity';
import { CreateClienteDto } from '../dto/create-cliente.dto';
import { UpdateClienteDto } from '../dto/update-cliente.dto';
import { ClienteFiltersDto } from '../dto/cliente-filters.dto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  async create(createClienteDto: CreateClienteDto): Promise<Cliente> {
    try {
      const cliente = this.clienteRepository.create(createClienteDto);
      const savedCliente = await this.clienteRepository.save(cliente);
      return savedCliente;
    } catch (error) {
      throw new BadRequestException('Erro ao criar cliente: ' + error.message);
    }
  }

  async findAll(filters: ClienteFiltersDto): Promise<{ data: Cliente[]; total: number; page: number; limit: number }> {
    const { page = 1, limit = 10, nome, ativo, sortBy = 'dataCadastro', sortOrder = 'DESC' } = filters;
    
    const queryBuilder = this.clienteRepository.createQueryBuilder('cliente');

    // Aplicar filtros
    if (nome) {
      queryBuilder.andWhere('cliente.nome ILIKE :nome', { nome: `%${nome}%` });
    }

    if (ativo !== undefined) {
      queryBuilder.andWhere('cliente.ativo = :ativo', { ativo });
    }

    // Aplicar ordenação
    if (sortBy === 'nome') {
      queryBuilder.orderBy(`LOWER(cliente.nome)`, sortOrder);
    } else {
      queryBuilder.orderBy(`cliente.${sortBy}`, sortOrder);
    }

    // Aplicar paginação
    const skip = (page - 1) * limit;
    queryBuilder.skip(skip).take(limit);

    const [data, total] = await queryBuilder.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
    };
  }

  async findOne(id: number): Promise<Cliente> {
    const cliente = await this.clienteRepository.findOne({ where: { id } });
    if (!cliente) {
      throw new NotFoundException(`Cliente com ID ${id} não encontrado`);
    }
    return cliente;
  }

  async update(id: number, updateClienteDto: UpdateClienteDto): Promise<Cliente> {
    const cliente = await this.findOne(id);
    
    try {
      Object.assign(cliente, updateClienteDto);
      return await this.clienteRepository.save(cliente);
    } catch (error) {
      throw new BadRequestException('Erro ao atualizar cliente: ' + error.message);
    }
  }

  async remove(id: number): Promise<void> {
    const cliente = await this.findOne(id);
    await this.clienteRepository.remove(cliente);
  }

  async removeMany(ids: number[]): Promise<void> {
    if (!ids || ids.length === 0) {
      throw new BadRequestException('IDs não fornecidos');
    }

    const result = await this.clienteRepository.delete(ids);
    if (result.affected === 0) {
      throw new NotFoundException('Nenhum cliente encontrado com os IDs fornecidos');
    }
  }

  async updateStatusMany(ids: number[], ativo: boolean): Promise<void> {
    if (!ids || ids.length === 0) {
      throw new BadRequestException('IDs não fornecidos');
    }

    const result = await this.clienteRepository.update(ids, { ativo });
    if (result.affected === 0) {
      throw new NotFoundException('Nenhum cliente encontrado com os IDs fornecidos');
    }
  }

  async getStatistics(): Promise<{
    total: number;
    ativos: number;
    inativos: number;
    crescimento: number;
  }> {
    const [total, ativos, inativos] = await Promise.all([
      this.clienteRepository.count(),
      this.clienteRepository.count({ where: { ativo: true } }),
      this.clienteRepository.count({ where: { ativo: false } }),
    ]);

    // Calcular crescimento baseado nos últimos 3 meses vs 3 meses anteriores
    const agora = new Date();
    const tresMesesAtras = new Date();
    tresMesesAtras.setMonth(agora.getMonth() - 3);
    
    const seisMesesAtras = new Date();
    seisMesesAtras.setMonth(agora.getMonth() - 6);

    const [cadastrosUltimos3Meses, cadastros3MesesAnteriores] = await Promise.all([
      this.clienteRepository.count({
        where: {
          dataCadastro: Between(tresMesesAtras, agora),
        },
      }),
      this.clienteRepository.count({
        where: {
          dataCadastro: Between(seisMesesAtras, tresMesesAtras),
        },
      }),
    ]);

    const crescimento = cadastros3MesesAnteriores > 0 
      ? Math.round(((cadastrosUltimos3Meses - cadastros3MesesAnteriores) / cadastros3MesesAnteriores) * 100)
      : cadastrosUltimos3Meses > 0 ? 100 : 0;

    return {
      total,
      ativos,
      inativos,
      crescimento,
    };
  }

  async getGrowthData(): Promise<Array<{ mesAno: string; quantidade: number }>> {
    const seisMesesAtras = new Date();
    seisMesesAtras.setMonth(seisMesesAtras.getMonth() - 6);

    const query = `
      SELECT 
        TO_CHAR("dataCadastro", 'MM/YYYY') as "mesAno",
        COUNT(*)::integer as quantidade
      FROM clientes 
      WHERE "dataCadastro" >= $1
      GROUP BY TO_CHAR("dataCadastro", 'MM/YYYY')
      ORDER BY TO_CHAR("dataCadastro", 'MM/YYYY')
    `;

    const result = await this.clienteRepository.query(query, [seisMesesAtras]);
    return result;
  }
}
