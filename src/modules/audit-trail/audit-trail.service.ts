// audit-trail.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditTrail } from 'src/entities/audit-trail.entity';
import { CreateAuditTrailDto } from 'src/dto/create-audit-trail.dto';

@Injectable()
export class AuditTrailService {
  constructor(
    @InjectRepository(AuditTrail)
    private readonly auditTrailRepository: Repository<AuditTrail>,
  ) {}

  async auditTrail(data: CreateAuditTrailDto): Promise<void> {
    const { action, actionId, date, relatedTo, comment, user, extra } = data;

    const auditTrail = new AuditTrail();
    auditTrail.action = action;
    auditTrail.actionId = actionId;
    auditTrail.date = date;
    auditTrail.relatedTo = relatedTo;
    auditTrail.comment = comment;
    auditTrail.user = user;
    auditTrail.extra = extra;

    await this.auditTrailRepository.save(auditTrail);
  }
}
