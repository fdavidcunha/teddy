import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { TypeOrmModule, getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { Cliente } from '../src/entities/cliente.entity';

describe('ClienteController (e2e)', () => {
  let app: INestApplication;
  let clienteRepository: Repository<Cliente>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          type: 'postgres',
          host: 'localhost',
          port: 5432,
          username: 'postgres',
          password: 'password',
          database: 'teddy_crm_test',
          entities: [Cliente],
          synchronize: true,
          dropSchema: true,
        }),
        AppModule,
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    
    // Configurar validação global para os testes
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    
    clienteRepository = moduleFixture.get<Repository<Cliente>>(getRepositoryToken(Cliente));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(async () => {
    await clienteRepository.clear();
  });

  describe('/clientes (POST)', () => {
    it('should create a new cliente', () => {
      const createClienteDto = {
        nome: 'João Silva',
        salario: 5000,
        valorEmpresa: 150000,
        ativo: true,
      };

      return request(app.getHttpServer())
        .post('/clientes')
        .send(createClienteDto)
        .expect(201)
        .expect((res) => {
          expect(res.body.nome).toBe(createClienteDto.nome);
          expect(res.body.salario).toBe(createClienteDto.salario);
          expect(res.body.valorEmpresa).toBe(createClienteDto.valorEmpresa);
          expect(res.body.ativo).toBe(createClienteDto.ativo);
          expect(res.body.id).toBeDefined();
        });
    });

    it('should return 400 for invalid data', () => {
      const invalidClienteDto = {
        nome: '', // nome vazio
        salario: -1000, // salário negativo
        valorEmpresa: 150000,
        ativo: true,
      };

      return request(app.getHttpServer())
        .post('/clientes')
        .send(invalidClienteDto)
        .expect(400);
    });
  });

  describe('/clientes (GET)', () => {
    beforeEach(async () => {
      // Criar alguns clientes de teste
      const clientes = [
        {
          nome: 'João Silva',
          salario: 5000,
          valorEmpresa: 150000,
          ativo: true,
        },
        {
          nome: 'Maria Santos',
          salario: 6000,
          valorEmpresa: 200000,
          ativo: false,
        },
        {
          nome: 'Ana Costa',
          salario: 7000,
          valorEmpresa: 250000,
          ativo: true,
        },
      ];

      for (const cliente of clientes) {
        await clienteRepository.save(clienteRepository.create(cliente));
      }
    });

    it('should return all clientes', () => {
      return request(app.getHttpServer())
        .get('/clientes')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveLength(3);
          expect(res.body.total).toBe(3);
          expect(res.body.page).toBe(1);
          expect(res.body.limit).toBe(10);
        });
    });

    it('should filter clientes by nome', () => {
      return request(app.getHttpServer())
        .get('/clientes?nome=João')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveLength(1);
          expect(res.body.data[0].nome).toBe('João Silva');
        });
    });

    it('should filter clientes by ativo status', () => {
      return request(app.getHttpServer())
        .get('/clientes?ativo=true')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveLength(2);
          expect(res.body.data.every(c => c.ativo)).toBe(true);
        });
    });

    it('should sort clientes by nome', () => {
      return request(app.getHttpServer())
        .get('/clientes?sortBy=nome&sortOrder=ASC')
        .expect(200)
        .expect((res) => {
          expect(res.body.data[0].nome).toBe('Ana Costa');
          expect(res.body.data[1].nome).toBe('João Silva');
          expect(res.body.data[2].nome).toBe('Maria Santos');
        });
    });

    it('should sort clientes by salario', () => {
      return request(app.getHttpServer())
        .get('/clientes?sortBy=salario&sortOrder=DESC')
        .expect(200)
        .expect((res) => {
          expect(parseFloat(res.body.data[0].salario)).toBe(7000);
          expect(parseFloat(res.body.data[1].salario)).toBe(6000);
          expect(parseFloat(res.body.data[2].salario)).toBe(5000);
        });
    });

    it('should handle pagination', () => {
      return request(app.getHttpServer())
        .get('/clientes?page=1&limit=2')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveLength(2);
          expect(parseInt(res.body.page)).toBe(1);
          expect(parseInt(res.body.limit)).toBe(2);
          expect(parseInt(res.body.total)).toBe(3);
        });
    });

    it('should handle case-insensitive nome filter', () => {
      return request(app.getHttpServer())
        .get('/clientes?nome=joão')
        .expect(200)
        .expect((res) => {
          expect(res.body.data).toHaveLength(1);
          expect(res.body.data[0].nome).toBe('João Silva');
        });
    });
  });

  describe('/clientes/:id (GET)', () => {
    let clienteId: number;

    beforeEach(async () => {
      const cliente = await clienteRepository.save(
        clienteRepository.create({
          nome: 'João Silva',
          salario: 5000,
          valorEmpresa: 150000,
          ativo: true,
        }),
      );
      clienteId = cliente.id;
    });

    it('should return a cliente by id', () => {
      return request(app.getHttpServer())
        .get(`/clientes/${clienteId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(clienteId);
          expect(res.body.nome).toBe('João Silva');
        });
    });

    it('should return 404 for non-existent cliente', () => {
      return request(app.getHttpServer()).get('/clientes/999').expect(404);
    });
  });

  describe('/clientes/:id (PATCH)', () => {
    let clienteId: number;

    beforeEach(async () => {
      const cliente = await clienteRepository.save(
        clienteRepository.create({
          nome: 'João Silva',
          salario: 5000,
          valorEmpresa: 150000,
          ativo: true,
        }),
      );
      clienteId = cliente.id;
    });

    it('should update a cliente', () => {
      const updateData = {
        nome: 'João Silva Santos',
        salario: 6000,
      };

      return request(app.getHttpServer())
        .patch(`/clientes/${clienteId}`)
        .send(updateData)
        .expect(200)
        .expect((res) => {
          expect(res.body.nome).toBe(updateData.nome);
          expect(parseFloat(res.body.salario)).toBe(updateData.salario);
          expect(parseFloat(res.body.valorEmpresa)).toBe(150000); // não alterado
        });
    });
  });

  describe('/clientes/:id (DELETE)', () => {
    let clienteId: number;

    beforeEach(async () => {
      const cliente = await clienteRepository.save(
        clienteRepository.create({
          nome: 'João Silva',
          salario: 5000,
          valorEmpresa: 150000,
          ativo: true,
        }),
      );
      clienteId = cliente.id;
    });

    it('should delete a cliente', () => {
      return request(app.getHttpServer())
        .delete(`/clientes/${clienteId}`)
        .expect(204);
    });

    it('should return 404 when trying to delete non-existent cliente', () => {
      return request(app.getHttpServer()).delete('/clientes/999').expect(404);
    });
  });

  describe('/clientes/statistics (GET)', () => {
    beforeEach(async () => {
      // Criar clientes de teste com datas diferentes para testar crescimento
      const clientes = [
        { 
          nome: 'Cliente 1', 
          salario: 5000, 
          valorEmpresa: 150000, 
          ativo: true,
          dataCadastro: new Date('2025-01-01')
        },
        { 
          nome: 'Cliente 2', 
          salario: 6000, 
          valorEmpresa: 200000, 
          ativo: true,
          dataCadastro: new Date('2025-02-01')
        },
        {
          nome: 'Cliente 3',
          salario: 4000,
          valorEmpresa: 100000,
          ativo: false,
          dataCadastro: new Date('2025-03-01')
        },
        {
          nome: 'Cliente 4',
          salario: 7000,
          valorEmpresa: 250000,
          ativo: true,
          dataCadastro: new Date('2025-04-01')
        },
      ];

      for (const cliente of clientes) {
        await clienteRepository.save(clienteRepository.create(cliente));
      }
    });

    it('should return client statistics', () => {
      return request(app.getHttpServer())
        .get('/clientes/statistics')
        .expect(200)
        .expect((res) => {
          expect(res.body.total).toBe(4);
          expect(res.body.ativos).toBe(3);
          expect(res.body.inativos).toBe(1);
          expect(typeof res.body.crescimento).toBe('number');
        });
    });
  });

  describe('/clientes/growth-data (GET)', () => {
    beforeEach(async () => {
      // Criar clientes com datas específicas para testar growth data
      const clientes = [
        { 
          nome: 'Cliente Jan', 
          salario: 5000, 
          valorEmpresa: 150000, 
          ativo: true,
          dataCadastro: new Date('2025-01-15')
        },
        { 
          nome: 'Cliente Fev', 
          salario: 6000, 
          valorEmpresa: 200000, 
          ativo: true,
          dataCadastro: new Date('2025-02-15')
        },
        {
          nome: 'Cliente Mar',
          salario: 4000,
          valorEmpresa: 100000,
          ativo: false,
          dataCadastro: new Date('2025-03-15')
        },
      ];

      for (const cliente of clientes) {
        await clienteRepository.save(clienteRepository.create(cliente));
      }
    });

    it('should return growth data', () => {
      return request(app.getHttpServer())
        .get('/clientes/growth-data')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          // Se há dados, verificar a estrutura
          if (res.body.length > 0) {
            expect(res.body[0]).toHaveProperty('mesAno');
            expect(res.body[0]).toHaveProperty('quantidade');
            expect(typeof res.body[0].quantidade).toBe('number');
          }
        });
    });
  });

  // Comentado: endpoints bulk não implementados ainda
  /*
  describe('/clientes/bulk (DELETE)', () => {
    let clienteIds: number[];

    beforeEach(async () => {
      // Criar clientes para teste de exclusão em lote
      const clientes = [
        { nome: 'Cliente 1', salario: 5000, valorEmpresa: 150000, ativo: true },
        { nome: 'Cliente 2', salario: 6000, valorEmpresa: 200000, ativo: true },
        { nome: 'Cliente 3', salario: 4000, valorEmpresa: 100000, ativo: false },
      ];

      const savedClientes = [];
      for (const cliente of clientes) {
        const saved = await clienteRepository.save(clienteRepository.create(cliente));
        savedClientes.push(saved);
      }
      clienteIds = savedClientes.map(c => c.id);
    });

    it('should delete multiple clientes', () => {
      return request(app.getHttpServer())
        .delete('/clientes/bulk')
        .send({ ids: clienteIds })
        .expect(204);
    });

    it('should return 400 for empty ids array', () => {
      return request(app.getHttpServer())
        .delete('/clientes/bulk')
        .send({ ids: [] })
        .expect(400);
    });
  });

  describe('/clientes/bulk/status (PATCH)', () => {
    let clienteIds: number[];

    beforeEach(async () => {
      // Criar clientes para teste de atualização de status em lote
      const clientes = [
        { nome: 'Cliente 1', salario: 5000, valorEmpresa: 150000, ativo: true },
        { nome: 'Cliente 2', salario: 6000, valorEmpresa: 200000, ativo: true },
      ];

      const savedClientes = [];
      for (const cliente of clientes) {
        const saved = await clienteRepository.save(clienteRepository.create(cliente));
        savedClientes.push(saved);
      }
      clienteIds = savedClientes.map(c => c.id);
    });

    it('should update status of multiple clientes', () => {
      return request(app.getHttpServer())
        .patch('/clientes/bulk/status')
        .send({ ids: clienteIds, ativo: false })
        .expect(200);
    });

    it('should return 400 for empty ids array', () => {
      return request(app.getHttpServer())
        .patch('/clientes/bulk/status')
        .send({ ids: [], ativo: false })
        .expect(400);
    });
  });
  */
});
