import { DataSource } from 'typeorm';
import { Cliente } from '../entities/cliente.entity';

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_DATABASE || 'teddy_crm',
  entities: [Cliente],
  synchronize: true,
});

async function seed() {
  try {
    await dataSource.initialize();
    console.log('📊 Conectado ao banco de dados');

    const clienteRepository = dataSource.getRepository(Cliente);

    // Verificar se já existem clientes
    const existingClients = await clienteRepository.count();
    if (existingClients > 0) {
      console.log(`✅ Já existem ${existingClients} clientes no banco`);
      return;
    }

    // Dados de exemplo
    const clientesExemplo = [
      {
        nome: 'João Silva',
        salario: 5000.0,
        valorEmpresa: 150000.0,
        ativo: true,
      },
      {
        nome: 'Maria Santos',
        salario: 6000.0,
        valorEmpresa: 200000.0,
        ativo: true,
      },
      {
        nome: 'Pedro Oliveira',
        salario: 4500.0,
        valorEmpresa: 120000.0,
        ativo: false,
      },
      {
        nome: 'Ana Costa',
        salario: 7000.0,
        valorEmpresa: 250000.0,
        ativo: true,
      },
      {
        nome: 'Carlos Ferreira',
        salario: 5500.0,
        valorEmpresa: 180000.0,
        ativo: true,
      },
      {
        nome: 'Lucia Mendes',
        salario: 4800.0,
        valorEmpresa: 140000.0,
        ativo: false,
      },
      {
        nome: 'Roberto Alves',
        salario: 6200.0,
        valorEmpresa: 220000.0,
        ativo: true,
      },
      {
        nome: 'Fernanda Lima',
        salario: 5200.0,
        valorEmpresa: 160000.0,
        ativo: true,
      },
      {
        nome: 'Marcos Souza',
        salario: 5800.0,
        valorEmpresa: 190000.0,
        ativo: true,
      },
      {
        nome: 'Patricia Rocha',
        salario: 4900.0,
        valorEmpresa: 135000.0,
        ativo: false,
      },
    ];

    // Criar clientes com datas diferentes para simular crescimento
    const clientes = clientesExemplo.map((cliente, index) => {
      const dataCadastro = new Date();
      dataCadastro.setMonth(dataCadastro.getMonth() - (index % 6)); // Últimos 6 meses
      dataCadastro.setDate(Math.floor(Math.random() * 28) + 1); // Dia aleatório

      return clienteRepository.create({
        ...cliente,
        dataCadastro,
      });
    });

    await clienteRepository.save(clientes);

    console.log(`✅ ${clientes.length} clientes criados com sucesso!`);
    console.log(
      '📈 Dados de exemplo incluem clientes dos últimos 6 meses para simular crescimento',
    );
  } catch (error) {
    console.error('❌ Erro ao popular o banco:', error);
  } finally {
    await dataSource.destroy();
  }
}

seed();
