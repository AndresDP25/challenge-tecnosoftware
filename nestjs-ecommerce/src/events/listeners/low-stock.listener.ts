import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InventoryUpdatedEvent } from '../events';

/**
 * Listener para alertas de stock bajo
 * Se activa cuando el stock baja de 10 unidades
 * DESACOPLADO: InventoryService no sabe de este listener
 */
@Injectable()
export class LowStockListener {
  private readonly LOW_STOCK_THRESHOLD = 10;

  /**
   * Escuchar evento: inventory.updated
   * Solo reacciona si newQuantity < 10
   */
  @OnEvent('inventory.updated')
  async handleInventoryUpdated(event: InventoryUpdatedEvent) {
    if (event.newQuantity < this.LOW_STOCK_THRESHOLD) {
      // Aquí podríamos enviar email, slack, SMS, etc.
      console.log(
        `[LOW STOCK ALERT] ⚠️  Inventory ${event.inventoryId} is low: ${event.newQuantity} units`,
      );
      console.log(`  Product Variation: ${event.productVariationId}`);
      console.log(`  Country: ${event.countryCode}`);

      // TODO: Implementar envío de notificación real
      // await this.notificationService.sendLowStockAlert(event);
    }
  }
}


