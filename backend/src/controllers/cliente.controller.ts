import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { ClienteService } from '../services/cliente.service';
import { CreateClienteDto } from '../dto/create-cliente.dto';
import { UpdateClienteDto } from '../dto/update-cliente.dto';
import { ClienteFiltersDto } from '../dto/cliente-filters.dto';
import { ClienteResponseDto } from '../dto/cliente-response.dto';

@ApiTags('Clientes')
@Controller('clientes')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo cliente' })
  @ApiBody({ type: CreateClienteDto })
  @ApiResponse({
    status: 201,
    description: 'Cliente criado com sucesso',
    type: ClienteResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos fornecidos',
  })
  async create(@Body() createClienteDto: CreateClienteDto): Promise<ClienteResponseDto> {
    return await this.clienteService.create(createClienteDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar clientes com filtros e paginação' })
  @ApiQuery({ name: 'nome', required: false, description: 'Filtro por nome' })
  @ApiQuery({ name: 'ativo', required: false, description: 'Filtro por status ativo' })
  @ApiQuery({ name: 'sortBy', required: false, description: 'Campo para ordenação' })
  @ApiQuery({ name: 'sortOrder', required: false, description: 'Direção da ordenação' })
  @ApiQuery({ name: 'page', required: false, description: 'Número da página' })
  @ApiQuery({ name: 'limit', required: false, description: 'Itens por página' })
  @ApiResponse({
    status: 200,
    description: 'Lista de clientes retornada com sucesso',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: { $ref: '#/components/schemas/ClienteResponseDto' },
        },
        total: { type: 'number' },
        page: { type: 'number' },
        limit: { type: 'number' },
      },
    },
  })
  async findAll(@Query() filters: ClienteFiltersDto) {
    return await this.clienteService.findAll(filters);
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Obter estatísticas dos clientes' })
  @ApiResponse({
    status: 200,
    description: 'Estatísticas retornadas com sucesso',
    schema: {
      type: 'object',
      properties: {
        total: { type: 'number' },
        ativos: { type: 'number' },
        inativos: { type: 'number' },
        crescimento: { type: 'number' },
      },
    },
  })
  async getStatistics() {
    return await this.clienteService.getStatistics();
  }

  @Get('growth-data')
  @ApiOperation({ summary: 'Obter dados de crescimento dos clientes' })
  @ApiResponse({
    status: 200,
    description: 'Dados de crescimento retornados com sucesso',
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          mesAno: { type: 'string' },
          quantidade: { type: 'number' },
        },
      },
    },
  })
  async getGrowthData() {
    return await this.clienteService.getGrowthData();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obter um cliente por ID' })
  @ApiParam({ name: 'id', description: 'ID do cliente' })
  @ApiResponse({
    status: 200,
    description: 'Cliente encontrado',
    type: ClienteResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Cliente não encontrado',
  })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<ClienteResponseDto> {
    return await this.clienteService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualizar um cliente' })
  @ApiParam({ name: 'id', description: 'ID do cliente' })
  @ApiBody({ type: UpdateClienteDto })
  @ApiResponse({
    status: 200,
    description: 'Cliente atualizado com sucesso',
    type: ClienteResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Cliente não encontrado',
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos fornecidos',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateClienteDto: UpdateClienteDto,
  ): Promise<ClienteResponseDto> {
    return await this.clienteService.update(id, updateClienteDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Excluir um cliente' })
  @ApiParam({ name: 'id', description: 'ID do cliente' })
  @ApiResponse({
    status: 204,
    description: 'Cliente excluído com sucesso',
  })
  @ApiResponse({
    status: 404,
    description: 'Cliente não encontrado',
  })
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.clienteService.remove(id);
  }

  @Delete('batch')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Excluir múltiplos clientes' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        ids: {
          type: 'array',
          items: { type: 'number' },
          description: 'Array de IDs dos clientes a serem excluídos',
        },
      },
    },
  })
  @ApiResponse({
    status: 204,
    description: 'Clientes excluídos com sucesso',
  })
  @ApiResponse({
    status: 400,
    description: 'IDs não fornecidos',
  })
  @ApiResponse({
    status: 404,
    description: 'Nenhum cliente encontrado',
  })
  async removeMany(@Body('ids') ids: number[]): Promise<void> {
    await this.clienteService.removeMany(ids);
  }

  @Patch('batch/status')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Atualizar status de múltiplos clientes' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        ids: {
          type: 'array',
          items: { type: 'number' },
          description: 'Array de IDs dos clientes',
        },
        ativo: {
          type: 'boolean',
          description: 'Novo status ativo',
        },
      },
    },
  })
  @ApiResponse({
    status: 204,
    description: 'Status dos clientes atualizado com sucesso',
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos fornecidos',
  })
  @ApiResponse({
    status: 404,
    description: 'Nenhum cliente encontrado',
  })
  async updateStatusMany(
    @Body('ids') ids: number[],
    @Body('ativo') ativo: boolean,
  ): Promise<void> {
    await this.clienteService.updateStatusMany(ids, ativo);
  }
}
