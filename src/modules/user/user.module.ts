import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/entities/user.entity';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { UserController } from './user.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User]), CreateUserDto],
  controllers:[UserController],
  providers: [UserService],
  exports: [UserService]
})
export class UserModule {}
