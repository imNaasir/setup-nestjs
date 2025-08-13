// global-traits.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GlobalTraitsService } from './global-traits.service';
import { AuditTrail } from 'src/entities/audit-trail.entity';
import { AuditTrailModule } from 'src/modules/audit-trail/audit-trail.module';
import { AuditTrailService } from 'src/modules/audit-trail/audit-trail.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([AuditTrail]),
    AuditTrailModule, // Include AuditTrailModule
  ],
  providers: [GlobalTraitsService, AuditTrailService],
  exports: [GlobalTraitsService, AuditTrailService],
})
export class GlobalTraitsModule {}
