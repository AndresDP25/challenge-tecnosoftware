import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { AuditService } from '../../api/audit/services/audit.service';
import {
  ProductActivatedEvent,
  InventoryUpdatedEvent,
  UserRegisteredEvent,
} from '../events';

/**
 * Listener de auditoría
 * Escucha TODOS los eventos importantes y los guarda en audit_logs
 * DESACOPLADO: Los services no saben que este listener existe
 */
@Injectable()
export class AuditListener {
  constructor(private readonly auditService: AuditService) {}

  /**
   * Escuchar evento: product.activated
   */
  @OnEvent('product.activated')
  async handleProductActivated(event: ProductActivatedEvent) {
    await this.auditService.createLog(
      'product.activated',
      event,
      `Product ${event.productId} activated by merchant ${event.merchantId}`,
    );
    console.log(`[AUDIT] Product ${event.productId} activated`);
  }

  /**
   * Escuchar evento: inventory.updated
   */
  @OnEvent('inventory.updated')
  async handleInventoryUpdated(event: InventoryUpdatedEvent) {
    await this.auditService.createLog(
      'inventory.updated',
      event,
      `Inventory ${event.inventoryId}: ${event.oldQuantity} → ${event.newQuantity}`,
    );
    console.log(
      `[AUDIT] Inventory ${event.inventoryId}: ${event.oldQuantity} → ${event.newQuantity}`,
    );
  }

  /**
   * Escuchar evento: user.registered
   */
  @OnEvent('user.registered')
  async handleUserRegistered(event: UserRegisteredEvent) {
    await this.auditService.createLog(
      'user.registered',
      event,
      `New user registered: ${event.email}`,
    );
    console.log(`[AUDIT] New user: ${event.email}`);
  }
}


