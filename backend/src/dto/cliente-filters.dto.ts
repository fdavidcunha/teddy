import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsBoolean, IsNumber, Min, Max } from 'class-validator';
import { Transform } from 'class-transformer';

export class ClienteFiltersDto {
  @ApiProperty({ 
    description: 'Filtro por nome do cliente', 
    example: 'João',
    required: false
  })
  @IsOptional()
  @IsString()
  nome?: string;

  @ApiProperty({ 
    description: 'Filtro por status ativo', 
    example: true,
    required: false
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
  })
  @IsBoolean()
  ativo?: boolean;

  @ApiProperty({ 
    description: 'Campo para ordenação', 
    example: 'nome',
    enum: ['nome', 'salario', 'valorEmpresa', 'dataCadastro'],
    required: false
  })
  @IsOptional()
  @IsString()
  sortBy?: 'nome' | 'salario' | 'valorEmpresa' | 'dataCadastro';

  @ApiProperty({ 
    description: 'Direção da ordenação', 
    example: 'ASC',
    enum: ['ASC', 'DESC'],
    required: false
  })
  @IsOptional()
  @IsString()
  sortOrder?: 'ASC' | 'DESC';

  @ApiProperty({ 
    description: 'Número da página', 
    example: 1,
    minimum: 1,
    required: false
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(1)
  page?: number = 1;

  @ApiProperty({ 
    description: 'Quantidade de itens por página', 
    example: 10,
    minimum: 1,
    maximum: 100,
    required: false
  })
  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 10;
}
