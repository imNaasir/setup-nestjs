// src/decorators/audit.decorator.ts
import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { AuditTrailService } from 'src/modules/audit-trail/audit-trail.service';

export const Audit = createParamDecorator(async (_, ctx: ExecutionContext) => {
  const context = ctx.switchToHttp();
  const request = context.getRequest();
  const auditTrailService = request.get(AuditTrailService);
  return auditTrailService.auditTrail.bind(auditTrailService);
});
