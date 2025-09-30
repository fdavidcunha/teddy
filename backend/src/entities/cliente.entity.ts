import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('clientes')
export class Cliente {
  @ApiProperty({ description: 'ID único do cliente', example: 1 })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({ description: 'Nome do cliente', example: 'João Silva' })
  @Column({ type: 'varchar', length: 255 })
  nome: string;

  @ApiProperty({ description: 'Salário do cliente', example: 5000.0 })
  @Column({ type: 'decimal', precision: 10, scale: 2 })
  salario: number;

  @ApiProperty({
    description: 'Valor da empresa do cliente',
    example: 150000.0,
  })
  @Column({ type: 'decimal', precision: 12, scale: 2 })
  valorEmpresa: number;

  @ApiProperty({ description: 'Status ativo do cliente', example: true })
  @Column({ type: 'boolean', default: true })
  ativo: boolean;

  @ApiProperty({
    description: 'Data de cadastro do cliente',
    example: '2024-01-15',
  })
  @CreateDateColumn({ type: 'timestamp' })
  dataCadastro: Date;

  @ApiProperty({
    description: 'Data da última atualização',
    example: '2024-01-15T10:30:00Z',
  })
  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
