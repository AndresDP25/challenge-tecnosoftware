/**
 * Evento emitido cuando un merchant activa un producto
 * El producto pasa a estar visible para los clientes
 */
export class ProductActivatedEvent {
  productId: number;
  merchantId: number;
  timestamp: Date;

  constructor(productId: number, merchantId: number) {
    this.productId = productId;
    this.merchantId = merchantId;
    this.timestamp = new Date();
  }
}


