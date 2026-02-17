/**
 * Evento emitido cuando se actualiza la cantidad de stock
 * Útil para alertas de stock bajo, auditoría, etc.
 */
export class InventoryUpdatedEvent {
  inventoryId: number;
  productVariationId: number;
  countryCode: string;
  oldQuantity: number;
  newQuantity: number;
  timestamp: Date;

  constructor(
    inventoryId: number,
    productVariationId: number,
    countryCode: string,
    oldQuantity: number,
    newQuantity: number,
  ) {
    this.inventoryId = inventoryId;
    this.productVariationId = productVariationId;
    this.countryCode = countryCode;
    this.oldQuantity = oldQuantity;
    this.newQuantity = newQuantity;
    this.timestamp = new Date();
  }
}


