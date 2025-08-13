// src/seeds/seeds.service.ts

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { usersSeedData } from './users.seed';
import { User } from 'src/entities/user.entity';

@Injectable()
export class SeedsService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async seedUsers() {
    // if (process.env.NODE_ENV !== 'development') {
    //   console.log('Seeding is only allowed in development environment.');
    //   return;
    // }

    try {
      const existingUsersCount = await this.userRepository.count();
      if (existingUsersCount > 0) {
        console.log('Users already seeded.');
        return;
      }

      const createdUsers = await this.userRepository.save(
        usersSeedData.map((userData) => this.userRepository.create(userData)),
      );
      console.log(`${createdUsers.length} users seeded successfully.`);
    } catch (error) {
      console.error('Error seeding users:', error);
    }
  }
}
