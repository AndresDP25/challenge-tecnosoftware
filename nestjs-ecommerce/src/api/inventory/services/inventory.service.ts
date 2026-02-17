import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager } from 'typeorm';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Inventory } from '../../../database/entities/inventory.entity';
import { CreateInventoryDto, UpdateInventoryDto } from '../dto/inventory.dto';
import { errorMessages } from '../../../errors/custom';
import { InventoryUpdatedEvent } from '../../../events/events';

@Injectable()
export class InventoryService {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  /**
   * Obtener un registro de inventario por ID
   */
  async getInventory(inventoryId: number): Promise<Inventory> {
    const inventory = await this.entityManager.findOne(Inventory, {
      where: { id: inventoryId },
      relations: ['productVariation', 'country'],
    });

    if (!inventory) {
      throw new NotFoundException('Inventory not found');
    }

    return inventory;
  }

  /**
   * Obtener inventario por variación de producto y país
   * Útil para verificar stock antes de vender
   */
  async getInventoryByVariationAndCountry(
    productVariationId: number,
    countryCode: string,
  ): Promise<Inventory | null> {
    return this.entityManager.findOne(Inventory, {
      where: {
        productVariationId,
        countryCode,
      },
      relations: ['productVariation', 'country'],
    });
  }

  /**
   * Crear un nuevo registro de inventario
   */
  async createInventory(data: CreateInventoryDto): Promise<Inventory> {
    const inventory = this.entityManager.create(Inventory, {
      productVariationId: data.productVariationId,
      countryCode: data.countryCode,
      quantity: data.quantity,
    });
    return this.entityManager.save(inventory);
  }

  /**
   * Actualizar la cantidad de stock
   * Este método emite el evento inventory.updated
   */
  async updateInventory(
    inventoryId: number,
    data: UpdateInventoryDto,
  ): Promise<Inventory> {
    const inventory = await this.getInventory(inventoryId);

    // Guardar cantidad anterior para el evento
    const oldQuantity = inventory.quantity;

    // Actualizar cantidad
    const result = await this.entityManager
      .createQueryBuilder()
      .update<Inventory>(Inventory)
      .set({ quantity: data.quantity })
      .where('id = :id', { id: inventoryId })
      .returning(['id', 'quantity'])
      .execute();

    if (result.affected < 1) {
      throw new NotFoundException('Inventory not found');
    }

    // 🎉 EMITIR EVENTO: inventory.updated
    // Listeners pueden reaccionar a cambios de stock sin acoplamiento
    const event = new InventoryUpdatedEvent(
      inventoryId,
      inventory.productVariationId,
      inventory.countryCode,
      oldQuantity,
      data.quantity,
    );
    this.eventEmitter.emit('inventory.updated', event);

    return this.getInventory(inventoryId);
  }

  /**
   * Reducir stock (cuando se vende algo)
   * Este es un helper útil para futuras funcionalidades
   */
  async reduceStock(
    inventoryId: number,
    quantityToReduce: number,
  ): Promise<Inventory> {
    const inventory = await this.getInventory(inventoryId);

    if (inventory.quantity < quantityToReduce) {
      throw new Error('Insufficient stock');
    }

    const newQuantity = inventory.quantity - quantityToReduce;
    return this.updateInventory(inventoryId, { quantity: newQuantity });
  }

  /**
   * Verificar si hay stock disponible
   */
  async hasStock(inventoryId: number, quantity: number): Promise<boolean> {
    const inventory = await this.getInventory(inventoryId);
    return inventory.quantity >= quantity;
  }
}

