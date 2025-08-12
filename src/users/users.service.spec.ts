import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UsersService } from './users.service';
import { User } from './../user/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

jest.mock('bcrypt', () => ({
  hash: jest.fn(() => Promise.resolve('hashedPassword')),
}));

describe('UsersService', () => {
  let service: UsersService;
  let repo: jest.Mocked<Repository<User>>;

  const mockUser: User = {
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

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: {
            create: jest.fn().mockReturnValue(mockUser),
            save: jest.fn().mockResolvedValue(mockUser),
            findOne: jest.fn().mockResolvedValue(mockUser),
            find: jest.fn().mockResolvedValue([mockUser]),
          },
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repo = module.get<jest.Mocked<Repository<User>>>(getRepositoryToken(User)); // Pegar o repositório mockado
  });

  it('should hash password and save user', async () => {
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

    const result = await service.create(dto);

    expect(bcrypt.hash).toHaveBeenCalledWith(dto.password, 10);
    expect(repo.create).toHaveBeenCalledWith({
      ...dto,
      password: 'hashedPassword',
      role: 'admin',
    });
    expect(repo.save).toHaveBeenCalledWith(mockUser);
    expect(result).toEqual(mockUser);
  });

  it('should return a user by id', async () => {
    const result = await service.findOne(1);
    expect(result).toEqual(mockUser);
    expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
  });
});
