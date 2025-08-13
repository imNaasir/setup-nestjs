import { PartialType } from '@nestjs/mapped-types';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  isDecimal,
} from 'class-validator';
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  Index,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum AccountTypes {
  ASSET = 'asset',
  LIABILITY = 'liability',
  REVENUE = 'revenue',
  EXPENSE = 'expense',
  EQUITY = 'equity',
}
export enum AccountPositions {
  GENERAL = 'general',
  DETAIL = 'detail',
}

//-----------table-----------
@Entity({ name: 'accounts' })
export class Account {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  date: Date;

  @Column({ type: 'text' })
  name: string;

  @Column()
  number: string;

  @Index()
  @Column({ type: 'enum', enum: AccountTypes })
  type: AccountTypes;

  @Index()
  @Column({ type: 'enum', enum: AccountPositions })
  position: AccountPositions;

  @Column({ type: 'decimal', precision: 36, scale: 4, default: 0 })
  balance: number;

  @Column()
  parent: string;

  @Column({ nullable: true, default: 'this initialized account' })
  description: string;

  @Column({ default: 1 })
  is_active: boolean;

  // @Column({ type: 'text', default: "USD", nullable: true})
  @Column({ type: 'text', nullable: true })
  currency: string;

  @Column({ default: null })
  user: string;

  @Column({ default: 'draft' })
  status: string;

  @CreateDateColumn({ type: 'timestamp', name: 'created_at', nullable: true })
  createdAt?: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'updated_at', nullable: true })
  updatedAt?: Date;
}

//------------ create dto --------------------
export class AccountDto {
  @IsOptional()
  date: Date;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsEnum(AccountTypes)
  @IsNotEmpty()
  type: AccountTypes;

  @IsEnum(AccountPositions)
  @IsNotEmpty()
  position: AccountPositions;

  @IsOptional()
  number: string;

  @IsString()
  parent: string;

  @IsOptional()
  balance: number;

  @IsOptional()
  description: string;

  @IsOptional()
  is_active: boolean;

  @IsOptional()
  user: string;
}

export class UpdateAccountDto extends PartialType(AccountDto) {}
