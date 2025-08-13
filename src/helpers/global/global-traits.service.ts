// global-traits.service.ts
import { Injectable, Inject } from '@nestjs/common';
// import { AuditTrailService } from '../audit-trail/audit-trail.service';
import { EntityManager } from 'typeorm';
import { AuditTrail } from 'src/entities/audit-trail.entity';
import { Repository } from 'typeorm';
import { AuditTrailService } from 'src/modules/audit-trail/audit-trail.service';
import { AuthUser } from 'src/modules/auth/auth';

@Injectable()
export class GlobalTraitsService {
  constructor(
    @Inject(AuditTrailService)
    private auditTrailService: AuditTrailService,
    private entityManager: EntityManager,
  ) {}

  private userId: number;
  setUserId(userId: number) {
    this.userId = userId;
  }

  getUserId(): number {
    return this.userId;
  }

  paginate(object: any[], request: any): any {
    const { start, length } = request;
    console.log(length);

    const data = object.slice(Number(start), Number(length) + Number(start));

    return {
      recordsTotal: object.length,
      recordsFiltered: data.length,
      data: data,
    };
  }

  async auditTrail(
    action: string,
    actionId: number,
    relatedTo: string,
    comment: string,
  ): Promise<void> {
    await this.auditTrailService.auditTrail({
      action,
      actionId,
      date: new Date(),
      relatedTo,
      comment,
      user: AuthUser?.id || 1,
      extra: null,
    });
  }

  async withAuditTrail(
    repository: Repository<any>,
    relatedType: string,
    id?: number,
  ): Promise<any> {
    if (id) {
      const entity = await repository.findOneBy({ id });
      if (entity) {
        entity['auditTrail'] = await this.loadAuditTrails(
          entity.id,
          relatedType,
        );
      }
      return entity;
    } else {
      const entities = await repository.find();
      for (const entity of entities) {
        entity['auditTrail'] = await this.loadAuditTrails(
          entity.id,
          relatedType,
        );
      }
      return entities;
    }
  }

  async loadAuditTrails(
    relatedId: number,
    relatedType: string,
  ): Promise<AuditTrail[]> {
    return await this.entityManager.find(AuditTrail, {
      where: { relatedTo: relatedType, actionId: relatedId },
    });
  }

  // async filter(repository: Repository<any>, condition: string): Promise<any[]> {
  //   const queryBuilder = repository.createQueryBuilder();
  //   return await queryBuilder.where(condition).getMany();
  // }
}
