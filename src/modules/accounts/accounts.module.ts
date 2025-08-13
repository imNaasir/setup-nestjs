import { Module } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { AccountsController } from './accounts.controller';
import { Account, AccountDto } from 'src/entities/accounts.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccountStatement } from 'src/entities/account-statement.entity';

import { GlobalTraitsModule } from 'src/helpers/global/global-traits.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Account, AccountStatement]),
    AccountDto,
    GlobalTraitsModule,
  ],
  controllers: [AccountsController],
  providers: [AccountsService],
  exports: [AccountsService],
})
export class AccountsModule {}
