import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  ManyToOne,
} from 'typeorm';

@Entity()
export class AuditTrail {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  action: string;

  @Column()
  actionId: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  date: Date;

  @Column()
  relatedTo: string;

  @Column({ type: 'text' })
  comment: string;

  @Column()
  user: number;

  @Column({ type: 'json', nullable: true })
  extra: any;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}
