import { Controller, Get, Query } from '@nestjs/common';
import { AuditService } from '../services/audit.service';

@Controller('audit')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  @Get()
  async getLogs(@Query('eventType') eventType?: string) {
    return this.auditService.getLogs(eventType);
  }
}


