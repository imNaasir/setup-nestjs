// src/seeds/seeds.controller.ts

import { Controller, Get } from '@nestjs/common';
import { SeedsService } from './seeds.service';

@Controller('seeds')
export class SeedsController {
  constructor(private readonly seedsService: SeedsService) {}

  @Get('seed-users')
  async seedUsers() {
    await this.seedsService.seedUsers();
    return { message: 'Users seeded successfully' };
  }
}
