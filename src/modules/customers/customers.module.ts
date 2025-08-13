import { Module } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customer } from 'src/entities/customer.entity';
import { CreateCustomerDto } from 'src/dto/create-customer.dto';
import { CustomersController } from './customers.controller';
import { AuditTrailModule } from '../audit-trail/audit-trail.module';
import { GlobalTraitsModule } from 'src/helpers/global/global-traits.module';

@Module({
  imports: [TypeOrmModule.forFeature([Customer]), CreateCustomerDto, GlobalTraitsModule],
  controllers: [CustomersController],
  providers: [CustomersService],
  exports: [CustomersService]
})
export class CustomersModule {}
