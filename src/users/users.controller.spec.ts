import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;
  let service: UsersService;

  const mockUser = {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    password: 'hashedPassword',
    street: 'Rua A',
    city: 'São Paulo',
    state: 'SP',
    number: '123',
    phone: '11999999999',
    preferredPaymentMethod: 'card',
    cardLast4: '1234',
    cardBrand: 'Visa',
    role: 'admin',
    apartment: '',
    zipcode: '',
  };

  const mockUsersService = {
    create: jest.fn().mockResolvedValue(mockUser),
    findAll: jest.fn().mockResolvedValue([mockUser]),
    findOne: jest.fn().mockResolvedValue(mockUser),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
    service = module.get<UsersService>(UsersService);
  });

  it('should return a user by ID', async () => {
    expect(await controller.findOne(1)).toEqual(mockUser);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('should create a new user', async () => {
    const dto: CreateUserDto = {
      name: 'John Doe',
      email: 'john@example.com',
      password: '123456',
      street: 'Rua A',
      city: 'São Paulo',
      state: 'SP',
      number: '123',
      phone: '11999999999',
      preferredPaymentMethod: 'card',
      cardLast4: '1234',
      cardBrand: 'Visa',
      role: 'admin',
    };
    expect(await controller.create(dto)).toEqual(mockUser);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('findAll() should return an array of users', async () => {
    const result = await controller.findAll();
    expect(service.findAll).toHaveBeenCalled();
    expect(result).toEqual([mockUser]);
  });
});
