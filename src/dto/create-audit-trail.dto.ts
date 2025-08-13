// src/dto/create-audit-trail.dto.ts
export class CreateAuditTrailDto {
  action: string;
  actionId: number;
  date: Date;
  relatedTo: string;
  comment: string;
  user: number;
  extra?: any;
}
