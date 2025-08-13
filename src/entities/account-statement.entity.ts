import { IsNotEmpty, IsOptional, IsString, } from 'class-validator';
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';



//-----------table-----------
@Entity({ name: 'account_statements' })
export class AccountStatement {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    date: Date;

    @Column()
    account: string;

    @Column({ type: 'decimal', precision: 36, scale: 4, default: 0 })
    debit: number;

    @Column({ type: 'decimal', precision: 36, scale: 4, default: 0 })
    credit: number;

    @Column({ type: 'text', name: 'due_to' })
    dueTo: string;

    @Column({ type: 'text', name: 'due_to_id' })
    dueToId: string;

    @Column()
    table: string;   
    

    // @Column({ type: 'text', default: "USD", nullable: true})
      @Column({ type: 'text', nullable: true })
    currency: string;

    @Column({ default: null })
    user: string;

    @CreateDateColumn({ type: 'timestamp', name: 'created_at', nullable: true })
    createdAt?: Date;
  
    @UpdateDateColumn({ type: 'timestamp', name: 'updated_at', nullable: true })
    updatedAt?: Date;
}

//------------ create dto --------------------
export class AccountStatementDto {
    @IsOptional()
    date: Date;

    @IsNotEmpty()
    @IsString()
    account: string;

    @IsOptional()
    debit: number;

    @IsOptional()
    credit: number;

    @IsNotEmpty()
    @IsString()
    dueTo: string;

    @IsNotEmpty()
    @IsString()
    dueToId: string;

    @IsNotEmpty()
    @IsString()
    table: string;

    @IsOptional()
    user: string;
}
