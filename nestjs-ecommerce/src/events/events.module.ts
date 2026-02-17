import { Module } from '@nestjs/common';
import { AuditModule } from '../api/audit/audit.module';
import { AuditListener } from './listeners/audit.listener';
import { LowStockListener } from './listeners/low-stock.listener';
import { DepletedStockListener } from './listeners/depleted-stock.listener';
import { NotificationListener } from './listeners/notification.listener';

@Module({
  imports: [AuditModule], // Necesario para AuditListener
  providers: [
    AuditListener,
    LowStockListener,
    DepletedStockListener,
    NotificationListener,
  ],
  exports: [],
})
export class EventsModule {}
