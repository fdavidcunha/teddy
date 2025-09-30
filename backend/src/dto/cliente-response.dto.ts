import { ApiProperty } from '@nestjs/swagger';

export class ClienteResponseDto {
  @ApiProperty({ description: 'ID único do cliente', example: 1 })
  id: number;

  @ApiProperty({ description: 'Nome do cliente', example: 'João Silva' })
  nome: string;

  @ApiProperty({ description: 'Salário do cliente', example: 5000.00 })
  salario: number;

  @ApiProperty({ description: 'Valor da empresa do cliente', example: 150000.00 })
  valorEmpresa: number;

  @ApiProperty({ description: 'Status ativo do cliente', example: true })
  ativo: boolean;

  @ApiProperty({ description: 'Data de cadastro do cliente', example: '2024-01-15T00:00:00.000Z' })
  dataCadastro: Date;

  @ApiProperty({ description: 'Data da última atualização', example: '2024-01-15T10:30:00.000Z' })
  updatedAt: Date;
}
