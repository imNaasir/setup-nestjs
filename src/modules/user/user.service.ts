import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { UpdateUserDto } from 'src/dto/update-user.dto';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private UserRepository: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.UserRepository.find();
  }

  findOne(id: number) {
    return this.UserRepository.findOneBy({ id });
  }

  findByEmail(email: string) {
    return this.UserRepository.findOne({ where: { email } });
  }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const User = this.UserRepository.create(createUserDto);
    return await this.UserRepository.save(User);
  }

  async updateStatus(User: User): Promise<User> {
    return await this.UserRepository.save(User);
  }

  async cancel(User: User): Promise<User> {
    return await this.UserRepository.save(User);
  }
  // ------------------------------------------------------------------------------------------------
  async update(
    updateUserDto: UpdateUserDto,
    id: number,
  ): Promise<User | undefined> {
    const User = await this.UserRepository.findOneBy({ id });
    if (!User) {
      throw new NotFoundException(`User with id ${id} not found.`);
    }

    User.first_name = updateUserDto.first_name;
    User.last_name = updateUserDto.last_name;
    User.phone = updateUserDto.phone;
    User.email = updateUserDto.email;
    User.password = updateUserDto.password;

    return await this.UserRepository.save(User);
  }

  async delete(id: number): Promise<void> {
    await this.UserRepository.delete(id);
  }

  async pagination(page: number = 1, limit: number = 10): Promise<User[]> {
    const skip = (page - 1) * limit;
    return this.UserRepository.find({
      take: limit,
      skip: skip,
    });
  }
}
