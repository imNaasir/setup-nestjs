import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { AccountDto } from 'src/entities/accounts.entity';

@Controller('api/accounts')
export class AccountsController {
  constructor(private accountService: AccountsService) {}
  @Get()
  findAll() {
    return this.accountService.findAll();
  }

  @Post('pagination')
  async pagination(@Body() request: any) {
    return this.accountService.pagination(request);
  }
}
