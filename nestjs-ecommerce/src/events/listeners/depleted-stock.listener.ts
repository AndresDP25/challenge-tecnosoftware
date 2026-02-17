import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InventoryUpdatedEvent } from '../events';

/**
 * Listener para stock agotado
 * Se activa cuando quantity llega a 0
 * Podría desactivar automáticamente el producto
 */
@Injectable()
export class DepletedStockListener {
  /**
   * Escuchar evento: inventory.updated
   * Solo reacciona si newQuantity === 0
   */
  @OnEvent('inventory.updated')
  async handleInventoryUpdated(event: InventoryUpdatedEvent) {
    if (event.newQuantity === 0) {
      console.log(
        `[DEPLETED STOCK] ❌ Inventory ${event.inventoryId} is OUT OF STOCK`,
      );
      console.log(`  Product Variation: ${event.productVariationId}`);
      console.log(`  Country: ${event.countryCode}`);

      // TODO: Aquí podríamos desactivar automáticamente el producto
      // await this.productService.deactivateProduct(event.productVariationId);
    }
  }
}


