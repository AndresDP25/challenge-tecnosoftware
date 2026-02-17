import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { InventoryService } from '../services/inventory.service';
import { CreateInventoryDto, UpdateInventoryDto } from '../dto/inventory.dto';
import { Auth } from '../../auth/guards/auth.decorator';
import { RoleIds } from '../../role/enum/role.enum';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  /**
   * GET /inventory/:id
   * Obtener inventario por ID
   * Público (cualquiera puede ver stock)
   */
  @Get(':id')
  async getInventory(@Param('id', ParseIntPipe) id: number) {
    return this.inventoryService.getInventory(id);
  }

  /**
   * POST /inventory
   * Crear nuevo registro de inventario
   * Solo Admin y Merchant
   */
  @Post()
  @Auth(RoleIds.Admin, RoleIds.Merchant)
  async createInventory(@Body() data: CreateInventoryDto) {
    return this.inventoryService.createInventory(data);
  }

  /**
   * PATCH /inventory/:id
   * Actualizar cantidad de stock
   * Solo Admin y Merchant
   * Este endpoint emitirá el evento inventory.updated
   */
  @Patch(':id')
  @Auth(RoleIds.Admin, RoleIds.Merchant)
  async updateInventory(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateInventoryDto,
  ) {
    return this.inventoryService.updateInventory(id, data);
  }
}

