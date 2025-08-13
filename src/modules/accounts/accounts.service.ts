import { Injectable } from '@nestjs/common';
import {
  Account,
  AccountDto,
  UpdateAccountDto,
} from 'src/entities/accounts.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import { GlobalTraitsService } from 'src/helpers/global/global-traits.service';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(Account)
    private accountRepository: Repository<Account>,
    private readonly globalTraitsService: GlobalTraitsService,
  ) {}

  async pagination(request: any): Promise<any> {
    const accounts = await this.accountRepository.find({});
    return this.globalTraitsService.paginate(accounts, request);
  }

  async findAll(): Promise<Account[]> {
    return await this.globalTraitsService.withAuditTrail(
      this.accountRepository,
      'Account',
    );
  }
}
