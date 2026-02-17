import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Inventory } from '../../database/entities/inventory.entity';
import { InventoryService } from './services/inventory.service';
import { InventoryController } from './controllers/inventory.controller';
import { UserModule } from '../user/user.module';

@Module({
  imports: [
    // Registrar la entidad Inventory para usar con TypeORM
    TypeOrmModule.forFeature([Inventory]),
    // Importar UserModule para que AuthGuard pueda acceder a UserService
    UserModule,
  ],
  controllers: [InventoryController],
  providers: [InventoryService],
  exports: [InventoryService], // Exportar para que otros módulos puedan usarlo
})
export class InventoryModule {}

