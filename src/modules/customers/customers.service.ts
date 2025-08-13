import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from '../../entities/customer.entity';
import { CreateCustomerDto } from 'src/dto/create-customer.dto';
import { UpdateCustomerDto } from 'src/dto/update-customer.dto';
import { GlobalTraitsService } from 'src/helpers/global/global-traits.service';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private customerRepository: Repository<Customer>,
    private readonly globalTraitsService: GlobalTraitsService,
  ) {}

  async pagination(request: any): Promise<any> {
    const allCustomers = await this.customerRepository.find({});
    return this.globalTraitsService.paginate(allCustomers, request);
  }

  async findAll(): Promise<Customer[]> {
    return await this.globalTraitsService.withAuditTrail(
      this.customerRepository,
      'Customer',
    );
  }

  async findOne(id: number): Promise<Customer> {
    this.customerRepository.findOneBy({id})
    return await this.globalTraitsService.withAuditTrail(
      this.customerRepository,
      'Customer',
      id,
    );
  }

  async create(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    const customer = this.customerRepository.create(createCustomerDto);
    const savedCustomer = await this.customerRepository.save(customer);
    await this.globalTraitsService.auditTrail(
      'Create Customer',
      savedCustomer.id,
      'Customer',
      `Created customer with ID: ${savedCustomer.id}`,
    );
    return savedCustomer;
  }

  async updateStatus(customer: Customer): Promise<Customer> {
    await this.globalTraitsService.auditTrail(
      'Update Customer Status',
      customer.id,
      'Customer',
      `Submitted for customer with ID: ${customer.id}`,
    );
    return await this.customerRepository.save(customer);
  }

  async cancel(customer: Customer): Promise<Customer> {
    await this.globalTraitsService.auditTrail(
      'Cancel Customer',
      customer.id,
      'Customer',
      `Canceled customer with ID: ${customer.id}`,
    );
    return await this.customerRepository.save(customer);
  }

  async update(
    updateCustomerDto: UpdateCustomerDto,
    id: number,
  ): Promise<Customer | undefined> {
    const customer = await this.customerRepository.findOneBy({ id });
    if (!customer) {
      throw new NotFoundException(`Customer with id ${id} not found.`);
    }

    customer.date = updateCustomerDto.date;
    customer.first_name = updateCustomerDto.first_name;
    customer.last_name = updateCustomerDto.last_name;
    customer.Display_name = updateCustomerDto.Display_name;
    customer.phone = updateCustomerDto.phone;
    customer.email = updateCustomerDto.email;
    customer.city = updateCustomerDto.city;
    customer.district = updateCustomerDto.district;
    customer.village = updateCustomerDto.village;

    await this.globalTraitsService.auditTrail(
      'Update Customer',
      customer.id,
      'Customer',
      `Updated customer with ID: ${customer.id}`,
    );

    return await this.customerRepository.save(customer);
  }

  async delete(id: number): Promise<void> {
    const customer = await this.customerRepository.findOneBy({ id });
    if (!customer) {
      throw new NotFoundException(`Customer with id ${id} not found.`);
    }
    await this.globalTraitsService.auditTrail(
      'Delete Customer',
      customer.id,
      'Customer',
      `Deleted customer with ID: ${customer.id}`,
    );

    await this.customerRepository.delete(id);
  }
}
