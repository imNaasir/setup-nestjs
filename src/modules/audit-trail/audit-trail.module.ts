//src/modules/audit-trail/audit-trail.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuditTrail } from 'src/entities/audit-trail.entity';
import { AuditTrailService } from './audit-trail.service'; // Adjust the import path

@Module({
  imports: [TypeOrmModule.forFeature([AuditTrail])],
  controllers: [],
  providers: [AuditTrailService],
  exports: [AuditTrailService],
})
export class AuditTrailModule {}
