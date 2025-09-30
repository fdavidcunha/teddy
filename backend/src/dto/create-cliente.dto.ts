import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsBoolean, IsNotEmpty, Min, MaxLength } from 'class-validator';

export class CreateClienteDto {
  @ApiProperty({ 
    description: 'Nome do cliente', 
    example: 'João Silva',
    maxLength: 255
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  nome: string;

  @ApiProperty({ 
    description: 'Salário do cliente', 
    example: 5000.00,
    minimum: 0
  })
  @IsNumber()
  @Min(0)
  salario: number;

  @ApiProperty({ 
    description: 'Valor da empresa do cliente', 
    example: 150000.00,
    minimum: 0
  })
  @IsNumber()
  @Min(0)
  valorEmpresa: number;

  @ApiProperty({ 
    description: 'Status ativo do cliente', 
    example: true,
    default: true
  })
  @IsBoolean()
  ativo: boolean = true;
}
